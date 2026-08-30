"use client";

import { useState } from "react";
import { Bot, X } from "lucide-react";
import AiraChat from "./AiraChat";

export default function AiraFloating() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* =====================================================
          AIRA CHAT PANEL
      ====================================================== */}

      {isOpen && (
        <div
          className="
            fixed
            bottom-[88px]
            left-3
            right-3
            z-[100]
            overflow-hidden
            rounded-[14px]
            border
            border-[#8FD3FF]/20
            bg-[#050505]
            shadow-[0_25px_80px_rgba(0,0,0,0.75)]
            animate-[airaCardIn_0.45s_cubic-bezier(0.16,1,0.3,1)]

            sm:bottom-[104px]
            sm:left-5
            sm:right-auto
            sm:w-[calc(100vw-2.5rem)]
            sm:max-w-[430px]

            md:left-7
            md:w-[430px]
          "
        >
          <div
            className="
              h-[min(72vh,620px)]
              min-h-[480px]

              sm:h-[min(680px,75vh)]
            "
          >
            <AiraChat />
          </div>
        </div>
      )}

      {/* =====================================================
          ASK AIRA BUTTON
      ====================================================== */}

      <div
        className="
          fixed
          bottom-4
          left-4
          z-[110]

          sm:bottom-6
          sm:left-6

          md:bottom-8
          md:left-8
        "
      >
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={isOpen ? "Close AIRA" : "Ask AIRA"}
          className="
            group
            flex
            h-12
            items-center
            gap-2.5
            rounded-full
            border
            border-[#8FD3FF]/25
            bg-[#0A0D10]
            px-3
            pr-4
            text-[#8FD3FF]
            shadow-[0_10px_35px_rgba(0,0,0,0.55)]
            outline-none
            transition-all
            duration-300

            hover:border-[#8FD3FF]/55
            hover:bg-[#0D1216]
            hover:shadow-[0_12px_40px_rgba(80,170,230,0.12)]

            active:scale-[0.97]

            sm:h-14
            sm:gap-3
            sm:px-4
            sm:pr-5
          "
        >
          {/* BOT ICON */}

          <span
            className="
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-[#8FD3FF]/20
              bg-[#10161B]

              sm:h-9
              sm:w-9
            "
          >
            {isOpen ? (
              <X
                size={17}
                strokeWidth={1.2}
                className="
                  text-[#BFE7FF]

                  sm:h-[18px]
                  sm:w-[18px]
                "
              />
            ) : (
              <Bot
                size={18}
                strokeWidth={1.1}
                className="
                  text-[#8FD3FF]
                  transition-transform
                  duration-300
                  group-hover:scale-110

                  sm:h-5
                  sm:w-5
                "
              />
            )}
          </span>

          {/* TEXT */}

          <span
            className="
              whitespace-nowrap
              text-[9px]
              font-medium
              uppercase
              tracking-[0.17em]
              text-[#BFE7FF]

              sm:text-[10px]
              sm:tracking-[0.20em]
            "
          >
            Ask AIRA
          </span>
        </button>
      </div>
    </>
  );
}