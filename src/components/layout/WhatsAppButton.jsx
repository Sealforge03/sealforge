"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { companyInfo } from "@/data/company";

const WHATSAPP_NUMBER = companyInfo.phone.replace(/\D/g, "");
const DEFAULT_MESSAGE =
  "Hello SealForge Engineering, I would like to enquire about your products.";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  DEFAULT_MESSAGE
)}`;

const DRAG_THRESHOLD_PX = 6;

const CORNER_CLASSES = {
  "bottom-right": "bottom-5 right-5 sm:bottom-6 sm:right-6",
  "bottom-left": "bottom-5 left-5 sm:bottom-6 sm:left-6",
  "top-right": "top-24 right-5 sm:top-24 sm:right-6",
  "top-left": "top-24 left-5 sm:top-24 sm:left-6",
};

export default function WhatsAppButton() {
  const [corner, setCorner] = useState("bottom-right");
  const [dragPos, setDragPos] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const buttonRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
  });

  const handlePointerDown = useCallback((e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };

    el.setPointerCapture?.(e.pointerId);
  }, []);

  const handlePointerMove = useCallback((e) => {
    const state = dragStateRef.current;
    if (!state.active) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) {
      return;
    }

    state.moved = true;
    setIsDragging(true);

    const el = buttonRef.current;
    const width = el?.offsetWidth || 56;
    const height = el?.offsetHeight || 56;
    const margin = 12;

    const nextX = Math.min(
      Math.max(margin, e.clientX - state.offsetX),
      window.innerWidth - width - margin
    );
    const nextY = Math.min(
      Math.max(margin, e.clientY - state.offsetY),
      window.innerHeight - height - margin
    );

    setDragPos({ x: nextX, y: nextY });
  }, []);

  const finishDrag = useCallback((e) => {
    const state = dragStateRef.current;
    if (!state.active) return;
    state.active = false;

    const el = buttonRef.current;
    if (el && e?.pointerId !== undefined) {
      try {
        el.releasePointerCapture?.(e.pointerId);
      } catch {
        // Ignore if pointer capture was already released
      }
    }

    if (state.moved && el) {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const isRight = centerX >= window.innerWidth / 2;
      const isBottom = centerY >= window.innerHeight / 2;

      const nextCorner = `${isBottom ? "bottom" : "top"}-${
        isRight ? "right" : "left"
      }`;
      setCorner(nextCorner);
    }

    setIsDragging(false);
    setDragPos(null);
  }, []);

  useEffect(() => {
    const onResize = () => {
      setDragPos(null);
      setIsDragging(false);
      dragStateRef.current.active = false;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleClick = useCallback((e) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      dragStateRef.current.moved = false;
    }
  }, []);

  const isLeftCorner = corner.endsWith("left");

  return (
    <a
      ref={buttonRef}
      href={WHATSAPP_HREF}
      draggable={false}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${companyInfo.name} on WhatsApp`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onClick={handleClick}
      style={
        dragPos
          ? {
              left: `${dragPos.x}px`,
              top: `${dragPos.y}px`,
              touchAction: "none",
            }
          : { touchAction: "none" }
      }
      className={`group fixed z-50 flex items-center gap-2.5 select-none print:hidden focus:outline-none ${
        dragPos ? "" : `${CORNER_CLASSES[corner]} transition-all duration-200`
      } ${isDragging ? "cursor-grabbing scale-105" : "cursor-grab"} ${
        isLeftCorner ? "flex-row-reverse" : ""
      }`}
    >
      {!isDragging && (
        <span
          className={`pointer-events-none hidden sm:inline-flex items-center rounded-full bg-steel-900/95 px-3.5 py-1.5 text-xs font-medium text-white shadow-lg ring-1 ring-white/10 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 ${
            isLeftCorner ? "-translate-x-2" : "translate-x-2"
          }`}
        >
          Chat on WhatsApp
        </span>
      )}

      <span className="relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] ring-1 ring-black/5 transition-all duration-200 group-hover:scale-105 group-hover:bg-[#20BD5A] group-hover:shadow-[0_12px_28px_rgba(37,211,102,0.5)] group-active:scale-95 group-focus-visible:ring-4 group-focus-visible:ring-[#25D366]/40">
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="h-7 w-7 sm:h-7.5 sm:w-7.5"
        >
          <path d="M16.004 2.667C8.65 2.667 2.667 8.65 2.667 16.004c0 2.353.615 4.651 1.783 6.678L2.56 29.59l7.068-1.854a13.28 13.28 0 0 0 6.376 1.622h.005c7.352 0 13.334-5.983 13.334-13.337 0-3.562-1.387-6.912-3.906-9.431a13.248 13.248 0 0 0-9.433-3.923zm0 24.442h-.004a11.06 11.06 0 0 1-5.638-1.544l-.405-.24-4.194 1.1 1.12-4.088-.264-.42a11.045 11.045 0 0 1-1.694-5.911c0-6.112 4.973-11.085 11.089-11.085 2.961 0 5.744 1.154 7.837 3.248a11.012 11.012 0 0 1 3.244 7.84c0 6.113-4.973 11.1-11.091 11.1zm6.082-8.303c-.333-.167-1.972-.973-2.278-1.084-.305-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.654-.991-.884-1.66-1.975-1.855-2.308-.194-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.195.222-.334.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.27-.65-.545-.562-.75-.572-.194-.01-.417-.012-.639-.012s-.583.083-.889.417c-.305.333-1.167 1.14-1.167 2.779s1.195 3.223 1.361 3.445c.167.222 2.351 3.59 5.696 5.035.796.344 1.417.549 1.901.703.799.254 1.526.218 2.1.132.641-.096 1.972-.806 2.25-1.584.278-.778.278-1.445.195-1.584-.084-.139-.306-.222-.639-.389z" />
        </svg>
      </span>
    </a>
  );
}
