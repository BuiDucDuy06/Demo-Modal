import { useState } from "react";
import { Modal } from "../components/Modal";

export function DemoModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Open Modal
      </button>

      <Modal
        open={open}
        title="Demo Modal"
        onClose={() => setOpen(false)}
      >
        <p className="mb-4 text-gray-600">
          Đây là nội dung demo được truyền vào Modal thông qua children.
        </p>

        <div className="rounded-lg bg-gray-100 p-4">
          <p className="font-medium">Hello React 👋</p>
          <p className="text-sm text-gray-500">
            Modal này có thể tái sử dụng cho nhiều nội dung khác nhau.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-white"
        >
          Close
        </button>
      </Modal>
    </div>
  );
}