"use client";

import { useEffect, useRef } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

type DialogOptions = {
  /** Move focus to the first focusable element (or [data-autofocus]) when opened. */
  autoFocus?: boolean;
};

/**
 * Keeps keyboard focus inside an overlay while it is open, closes it on Escape,
 * and restores focus to the element that opened it.
 */
export function useDialog<T extends HTMLElement>(
  open: boolean,
  onClose: () => void,
  options: DialogOptions = {}
) {
  const ref = useRef<T>(null);
  const closeRef = useRef(onClose);
  const { autoFocus = true } = options;

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const node = ref.current;
    if (!node) return;

    const restoreTo = document.activeElement as HTMLElement | null;

    const getFocusable = () =>
      Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getAttribute("aria-hidden") !== "true" && el.tabIndex !== -1
      );

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (autoFocus) {
      timer = setTimeout(() => {
        const target =
          node.querySelector<HTMLElement>("[data-autofocus]") ?? getFocusable()[0] ?? node;
        target.focus({ preventScroll: true });
      }, 40);
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) {
        event.preventDefault();
        node.focus({ preventScroll: true });
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !node.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey, true);

    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("keydown", onKey, true);
      if (restoreTo && typeof restoreTo.focus === "function") {
        restoreTo.focus({ preventScroll: true });
      }
    };
  }, [open, autoFocus]);

  return ref;
}
