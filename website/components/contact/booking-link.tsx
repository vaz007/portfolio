'use client';

import { useId, useRef, useState, type MouseEvent } from 'react';

import { external } from '@/lib/content/external';

type BookingLinkProps = { href: string; className?: string; children: React.ReactNode };

/**
 * A link to the scheduler that opens it in a dialog. The scheduler loads only once asked for.
 * Without JavaScript, or with a modifier key, it behaves as an ordinary link.
 */
export function BookingLink({ href, className, children }: BookingLinkProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState<string>();
  const title = useId();

  const open = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(href);
    url.searchParams.set('embed_type', 'Inline');
    url.searchParams.set('embed_domain', window.location.hostname);
    setSrc(url.href);
    dialog.current?.showModal();
  };

  return (
    <>
      <a className={className} href={href} {...external(href)} onClick={open}>
        {children}
      </a>
      <dialog
        ref={dialog}
        aria-labelledby={title}
        onClose={() => setSrc(undefined)}
        // A click whose target is the dialog itself landed on the backdrop.
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="bg-slot-white text-graphite rounded-screen backdrop:bg-graphite/70 m-auto h-[min(760px,92dvh)] w-[min(1040px,94vw)] max-w-none p-0"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-3">
            <h2 id={title} className="text-[18px] font-medium">
              Book a call
            </h2>
            <div className="flex items-center gap-5 text-[14px]">
              <a className="ln" href={href} {...external(href)}>
                Open in a new tab
              </a>
              <button type="button" className="ln" onClick={() => dialog.current?.close()}>
                Close
              </button>
            </div>
          </div>
          {src && <iframe src={src} title="Calendly scheduling" className="w-full flex-1 border-0" />}
        </div>
      </dialog>
    </>
  );
}
