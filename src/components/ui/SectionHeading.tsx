import React from "react";
import Icon from "./Icon";

export default function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: string }) {
  return <div className="mb-10 flex items-end justify-between gap-5"><div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#651e2b]">{eyebrow}</p><h2 className="font-display max-w-3xl text-[clamp(2.6rem,5vw,5.4rem)] leading-[.9] tracking-[-.045em]">{title}</h2></div>{action && <button className="hidden items-center gap-3 border-b border-black pb-1 text-[11px] uppercase tracking-[.15em] md:flex">{action}<Icon name="arrow" size={16} /></button>}</div>;
}