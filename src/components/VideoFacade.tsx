"use client";

import { useState } from "react";

/* Click-to-load YouTube player: shows the thumbnail, and only loads the
   iframe when clicked, so four videos don't slow the page down. */
export default function VideoFacade({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-xl border border-line bg-canvas">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          data-cursor="hover"
          className="group absolute inset-0 h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute inset-0 flex items-end justify-end p-3 sm:items-center sm:justify-center sm:p-0">
            <span className="flex h-11 w-11 items-center sm:h-16 sm:w-16 justify-center rounded-full bg-accent text-canvas transition-transform duration-300 group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                className="ml-0.5 h-5 w-5 sm:ml-1 sm:h-6 sm:w-6"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
