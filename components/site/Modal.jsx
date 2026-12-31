"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({ labelledBy, onClose, view, children }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    closeRef.current.focus({ preventScroll: true });
    closeRef.current.parentElement.scrollTop = 0;
  }, [view]);

  return (
    <dialog ref={dialogRef} className="modal" aria-labelledby={labelledBy}
      onCancel={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card glass">
        <button ref={closeRef} type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <X size={18} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
