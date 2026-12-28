"use client";

import { deleteAllExhibits } from '@/lib/storage';

// 저장 위치 안내와 이 앱이 저장한 기록의 전체 삭제.
export default function DeviceDataNotice() {
  const handleDeleteAll = () => {
    if (!window.confirm("이 기기에 저장된 기록을 모두 삭제할까요? 되돌릴 수 없습니다.")) return;
    deleteAllExhibits();
    window.location.reload();
  };

  return (
    <div className="space-y-1 py-2 text-center text-xs text-stone-500">
      <p>등록한 내용은 이 기기(브라우저)에만 저장되며 서버로 보내지 않습니다.</p>
      <button type="button" onClick={handleDeleteAll} className="underline cursor-pointer">
        저장 기록 모두 삭제
      </button>
    </div>
  );
}
