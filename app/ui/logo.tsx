import type { Ref } from "react";

// The mark as it looks everywhere. --mark-size sets its size; its glow reaches beyond that, behind
// whatever shares the nearest isolated ancestor.
export function Mark({ ref, className = "" }: { ref?: Ref<HTMLSpanElement>; className?: string }) {
  return (
    <span ref={ref} aria-hidden className={`gd-mark ${className}`}>
      <span className="gd-mark__glow gd-mark__glow--far" />
      <span className="gd-mark__glow gd-mark__glow--near" />
      <span className="gd-mark__lit" />
    </span>
  );
}

export function Logo({ className = "title" }: { className?: string }) {
  return (
    <span className={`gd-logo ${className}`}>
      <span className="sr-only">ghostdrop</span>
      <span aria-hidden>
        gh
        <Mark className="gd-logo__o" />
        stdrop
      </span>
    </span>
  );
}
