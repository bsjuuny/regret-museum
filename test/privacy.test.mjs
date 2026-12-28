// 기기 저장 기록의 전체 삭제·공유 동의·입력 길이 회귀 시험(가짜 localStorage, 외부 호출 없음).
// 실행(Node 22.18+): node --test test/privacy.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire, registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(root, 'package.json'));
const app = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).name;

registerHooks({
  resolve(specifier, context, next) {
    if (specifier === 'next/server') return { url: pathToFileURL(require.resolve('next/server')).href, shortCircuit: true };
    if (specifier.startsWith('@/')) return { url: pathToFileURL(path.join(root, `${specifier.slice(2)}.ts`)).href, shortCircuit: true };
    if (specifier.startsWith('.') && !path.extname(specifier) && context.parentURL?.endsWith('.ts')) {
      return next(`${specifier}.ts`, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (!url.endsWith('.ts')) return next(url, context);
    // 타입만 가져오는 import 를 지우려고 프로젝트의 TypeScript 로 변환한다.
    const ts = require('typescript');
    const source = ts.transpileModule(fs.readFileSync(fileURLToPath(url), 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    return { format: 'module', source, shortCircuit: true };
  },
});
const load = (file) => import(pathToFileURL(path.join(root, file)).href);
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const store = new Map();
globalThis.localStorage = {
  getItem: (k) => store.get(k) ?? null,
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
};
globalThis.window = { localStorage: globalThis.localStorage, location: { origin: 'http://localhost' } };

const APPS = {
  'emotion-receipt': ['src/lib/storage.ts', 'deleteAllReceipts', ['emotion_receipts_v1'], ['src/app/page.tsx', 'src/app/stats/page.tsx']],
  'regret-museum': ['lib/storage.ts', 'deleteAllExhibits', ['regret_exhibits', 'regret_current'], ['app/page.tsx', 'app/saved/page.tsx']],
  'menu-jaepanso': ['lib/storage.ts', 'deleteAllData', ['menuCondition'], ['app/page.tsx']],
  'oneul-title': ['lib/storage.ts', 'deleteAllSavedTitles', ['oneul-title.saved-titles'], ['components/TitleApp.tsx']],
};
const [storageFile, deleteAll, keys, screens] = APPS[app];

test('SM-01 전체 삭제는 이 앱의 저장 키를 모두 지우고 다른 키는 남긴다', async () => {
  const storage = await load(storageFile);
  for (const key of keys) store.set(key, '[]');
  store.set('other-app', 'keep');
  storage[deleteAll]();
  assert.deepEqual([...store.keys()], ['other-app']);
});

test('SM-01 화면에 저장 위치 안내와 전체 삭제가 있다', () => {
  for (const screen of screens) assert.match(read(screen), /DeviceDataNotice \/>|저장 기록 모두 삭제/);
});

if (app === 'emotion-receipt') {
  test('EM-01 공유 문구의 메모는 고른 경우에만 들어간다', async () => {
    const { shareReceipt } = await load('src/lib/share.ts');
    const copied = [];
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: { clipboard: { writeText: async (text) => copied.push(text) } },
    });
    const receipt = { finalMessage: '합성', totalAmount: 1000, memo: '합성-비밀메모' };
    await shareReceipt(receipt);
    await shareReceipt(receipt, true);
    assert.doesNotMatch(copied[0], /합성-비밀메모/);
    assert.match(copied[1], /합성-비밀메모/);
  });
}

if (app === 'oneul-title') {
  test('OT-01 서버는 180자를 넘는 요약을 거부한다', async () => {
    const { POST } = await load('app/api/generate-titles/route.ts');
    const call = (summary) =>
      POST(new Request('http://localhost/api/generate-titles', { method: 'POST', body: JSON.stringify({ summary, style: 'mixed' }) }));
    assert.equal((await call('가'.repeat(180))).status, 200);
    assert.equal((await call('가'.repeat(181))).status, 400);
  });

  test('OT-01 화면은 요약을 서버로 보내지 않는다', () => {
    assert.doesNotMatch(read('components/TitleApp.tsx'), /fetch\(/);
  });
}
