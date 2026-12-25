import { useLayoutEffect, useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
export function Dialog({
  children,
  close,
  left = false,
  title = "Product gallery",
}: {
  children: ReactNode;
  close: () => void;
  left?: boolean;
  title?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      data-lenis-prevent
    >
      <motion.div
        className={"drawer " + (left ? "left" : "")}
        initial={{ x: left ? "-100%" : "100%" }}
        animate={{ x: 0 }}
        exit={{ x: left ? "-100%" : "100%" }}
        transition={{ duration: 0.38, ease: [0.22, 0.65, 0.25, 1] }}
      >
        <button className="close" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </motion.div>
    </dialog>
  );
}
