import {useEffect, useRef, useState, type KeyboardEvent} from 'react';

export interface GateTabItem {
  id: string;
  label: string;
  title: string;
  body: string;
}

interface HiddenTabGateProps {
  gateId: string;
  label?: string;
  hint?: string;
  items: GateTabItem[];
  forceOpenAll?: boolean;
}

export default function HiddenTabGate({
  gateId,
  label = 'Optional supplementary details (Hidden Tab Gate)',
  hint = 'Select a tab to peek, or scroll down to read the full reference digest',
  items,
  forceOpenAll,
}: HiddenTabGateProps) {
  const [openTabId, setOpenTabId] = useState<string | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (forceOpenAll === true) {
      setOpenTabId((prev) => prev ?? items[0]?.id ?? null);
    } else if (forceOpenAll === false) {
      setOpenTabId(null);
    }
  }, [forceOpenAll, items]);

  const activeItem = items.find((item) => item.id === openTabId) ?? null;

  const handleTabClick = (tabId: string) => {
    setOpenTabId((prev) => (prev === tabId ? null : tabId));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (items.length === 0) return;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = items.length - 1;
    } else if (event.key === 'Escape') {
      setOpenTabId(null);
      return;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = items[nextIndex];
      setOpenTabId(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="mt-5 border-t border-dashed border-[#C1B398] pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span id={`gate-label-${gateId}`} className="text-xs font-bold text-[#605951]">
          {label}
        </span>
        <span className="text-xs text-[#605951]">{hint}</span>
      </div>

      <div
        role="tablist"
        aria-labelledby={`gate-label-${gateId}`}
        className="mt-2.5 flex flex-wrap gap-2 rounded-md border border-[#ACCEC0] bg-[#DEEBE5] p-1.5"
      >
        {items.map((item, idx) => {
          const isSelected = openTabId === item.id;
          const isFocusable = isSelected || (!openTabId && idx === 0);

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`tab-${gateId}-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${gateId}-${item.id}`}
              tabIndex={isFocusable ? 0 : -1}
              onClick={() => handleTabClick(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`min-h-10 rounded px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none ${
                isSelected
                  ? 'border border-[#61A6AB] bg-[#605951] text-[#FBEEC2] shadow-[inset_0_-3px_0_#61A6AB]'
                  : 'border border-transparent bg-transparent text-[#605951] hover:bg-[#ACCEC0]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          id={`panel-${gateId}-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${gateId}-${activeItem.id}`}
          className="mt-3 rounded-md border border-[#61A6AB] bg-[#DEEBE5] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h5 className="font-display text-sm font-bold text-[#605951]">
              {activeItem.title}
            </h5>
            <button
              type="button"
              onClick={() => {
                setOpenTabId(null);
                tabRefs.current[0]?.focus();
              }}
              className="rounded border border-[#C1B398] bg-[#FBEEC2] px-2.5 py-1 text-xs font-semibold text-[#605951] hover:border-[#61A6AB] hover:bg-[#ACCEC0] transition-colors"
            >
              Collapse
            </button>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#605951]">{activeItem.body}</p>
        </div>
      )}
    </div>
  );
}
