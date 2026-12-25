"use client";

import Image from "next/image";
import { useState } from "react";

export default function VideoSection() {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <section className="video-section" aria-label="Farmhouse experience">
      <div className="video-artwork">
        <svg
          className="video-overlay"
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M255 57C246 47 258 32 270 34C280 35 283 45 294 46C307 48 307 62 298 69C287 78 266 71 255 57Z"
            fill="#49c584"
          />
          <path
            d="M953 57C945 48 952 35 964 31C978 27 984 39 994 43C1006 47 1005 63 995 69C981 78 962 69 953 57Z"
            fill="#69c589"
          />
          <path
            d="M111 358C96 350 100 333 114 327C126 321 137 332 140 343C145 356 133 369 121 366C116 365 113 362 111 358Z"
            fill="#69c589"
          />
          <path
            d="M1114 426C1107 414 1119 399 1132 401C1144 402 1147 414 1156 420C1168 428 1163 444 1151 450C1137 457 1118 445 1114 426Z"
            fill="#49c584"
          />
          <path
            d="M389 673C380 662 389 646 402 644C414 642 420 654 431 658C444 663 439 678 428 685C415 693 397 684 389 673Z"
            fill="#69c589"
          />
          <path
            d="M180 341C140 280 168 206 220 179C270 154 270 98 340 77C410 56 470 96 530 118C600 144 660 103 720 109C780 116 825 149 875 158C950 171 990 158 1040 201C1105 258 1110 315 1075 354C1043 392 1074 431 1108 468C1142 506 1095 565 1035 569C970 573 930 546 865 565C800 585 760 637 690 634C620 632 580 597 520 582C450 564 400 595 340 573C275 549 250 516 250 464C250 416 210 376 180 341Z"
            fill="#24b987"
          />
          <path
            d="M180 341C140 280 168 206 220 179C270 154 270 98 340 77C410 56 470 96 530 118C600 144 660 103 720 109C780 116 825 149 875 158C950 171 990 158 1040 201C1105 258 1110 315 1075 354C1043 392 1074 431 1108 468C1142 506 1095 565 1035 569C970 573 930 546 865 565C800 585 760 637 690 634C620 632 580 597 520 582C450 564 400 595 340 573C275 549 250 516 250 464C250 416 210 376 180 341Z"
            transform="translate(-8 -6)"
            fill="none"
            stroke="#1d3828"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </svg>
        <div className="video-frame">
          {isStarted ? (
            <iframe
              className="youtube-player"
              src="https://www.youtube-nocookie.com/embed/B_gNoH9NYKY?autoplay=1&controls=1&playsinline=1&rel=0"
              title="Farmhouse video"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              className="youtube-poster"
              type="button"
              aria-label="Play farmhouse video"
              onClick={() => setIsStarted(true)}
            >
              <Image
                className="youtube-poster-image"
                src="/Images/Peacocks.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 85vw, 65vw"
              />
              <span className="youtube-poster-shade" />
              <span className="youtube-poster-play" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
