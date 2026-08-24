"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Sparkles,
  MessageCircle,
  Brain,
  Lightbulb,
  Bot,
} from "lucide-react";

type Message = {
  id: number;
  role: "aira" | "user";
  text: string;
  options?: string[];
};

type AiraWorkflow = {
  currentStage?: string;
  nextStage?: string;
  missingInformation?: string[];
  nextMissingField?: string;
  shouldAskQuestion?: boolean;
};

type AiraResponse = {
  conversationId: string;
  clientId: string;
  message: string;
  options?: string[];
  workflow?: AiraWorkflow;
};


const initialMessages: Message[] = [
  {
    id: 1,
    role: "aira",
    text: "Hello! Tell me a little about what you’d like to build.",
  },
];


export default function AiraSection() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  
  const [isTyping, setIsTyping] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [customOptionField, setCustomOptionField] = useState<string | null>(null);
  const [customOptionInput, setCustomOptionInput] = useState("");

  const [conversationId, setConversationId] = useState<string | null>(null);
  const [clientId, setClientId] = useState<string | null>(null);
  const [workflow, setWorkflow] = useState<AiraWorkflow | null>(null);
  const [multiSelect, setMultiSelect] = useState<string[]>([]);

  const messagesRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
  if (!messagesRef.current) return;

  messagesRef.current.scrollTo({
    top: messagesRef.current.scrollHeight,
    behavior: "smooth",
  });
}, [messages, isTyping]);


useEffect(() => {
  if (!isTyping) {
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }
}, [isTyping]);

  // Refresh persistence
  useEffect(() => {
    const storedConversationId = localStorage.getItem(
      "aira_conversation_id"
    );

    const storedClientId = localStorage.getItem(
      "aira_client_id"
    );

    if (storedConversationId && storedClientId) {
      setConversationId(storedConversationId);
      setClientId(storedClientId);
    }
  }, []);

  // ADD persistSession HERE
  const persistSession = (
    nextConversationId: string,
    nextClientId: string
  ) => {
    localStorage.setItem(
      "aira_conversation_id",
      nextConversationId
    );

    localStorage.setItem(
      "aira_client_id",
      nextClientId
    );

    setConversationId(nextConversationId);
    setClientId(nextClientId);
  };

const sendMessage = async (value: string) => {
  const userMessage: Message = {
    id: Date.now(),
    role: "user",
    text: value,
  };

  setMessages((current) => [
    ...current,
    userMessage,
  ]);

  setInput("");
  setCustomOptionField(null);
  setIsTyping(true);

  try {
    const body: {
      message: string;
      conversationId?: string;
      clientId?: string;
    } = {
      message: value,
    };

    if (conversationId) {
      body.conversationId = conversationId;
    }

    if (clientId) {
      body.clientId = clientId;
    }
    
const response = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL ?? "https://ayorix-backend.onrender.com"}/aira/chat`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  }
);

    if (!response.ok) {
      throw new Error(
        `AIRA request failed: ${response.status}`
      );
    }

    const data: AiraResponse =
      await response.json();

    if (
      !data.conversationId ||
      !data.clientId ||
      typeof data.message !== "string"
    ) {
      throw new Error(
        "Invalid AIRA response"
      );
    }

    persistSession(
      data.conversationId,
      data.clientId
    );

    if (data.workflow) {
      setWorkflow(data.workflow);
    }

    const airaMessage: Message = {
      id: Date.now() + 1,
      role: "aira",
      text: data.message,
      options: data.options ?? [],
    };

    setMessages((current) => [
      ...current,
      airaMessage,
    ]);
  } catch (error) {
    console.error(
      "[AIRA FRONTEND ERROR]",
      error
    );

    setMessages((current) => [
      ...current,
      {
        id: Date.now() + 1,
        role: "aira",
        text:
          "Sorry, something went wrong while connecting to AIRA.",
      },
    ]);
  } finally {
    setIsTyping(false);
  }
};

  const handleSubmit = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  const value = input.trim();

  if (!value || isTyping) return;

  await sendMessage(value);
};
  

  return (
  <section
  id="aira"
  className="
    relative
    overflow-hidden
    bg-[#050505]
    text-white
    animate-[airaFadeIn_1s_ease-out]
  "
>
  {/* AIRA ATMOSPHERE */}

<div
  className="
    pointer-events-none
    absolute
    left-1/2
    top-[8%]
    h-[420px]
    w-[420px]
    -translate-x-1/2
    rounded-full
    bg-[#9B6CFF]/[0.035]
    blur-[120px]
    animate-[airaGlow_8s_ease-in-out_infinite]
  "
/>

  

  {/* CONTENT */}
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">

        {/* INTRO */}

        <div className="max-w-[820px]">
          <div className="mb-7 flex items-center gap-3">
            

           <div className="mb-7 flex items-center gap-3">

  <span className="relative flex h-2 w-2 items-center justify-center">

    <span className="absolute h-2 w-2 animate-ping rounded-full bg-[#9B6CFF]/30" />

    <span className="relative h-1.5 w-1.5 rounded-full bg-[#9B6CFF]" />

  </span>

  <span className="text-[9px] uppercase tracking-[0.22em] text-[#9B6CFF]">
    AIRA · AYORIX AI Project Assistant
  </span>

</div>
</div>

          <h2 className="max-w-[800px] text-[clamp(2.3rem,5vw,4.2rem)] font-light leading-[0.98] tracking-[-0.055em]">
            Have an idea?
            <br />
            <span className="text-[#9B6CFF]">
              Start with AIRA.
            </span>
          </h2>

          <p className="mt-7 max-w-[590px] text-[14px] font-light leading-[1.9] text-[#777] sm:text-[15px]">
            You don’t need to know exactly what you need.
            Tell AIRA what you have in mind, and let the
            conversation help shape the project.
          </p>
        </div>

        {/* AIRA EXPERIENCE */}

        <div className="mt-16 lg:mt-20">
          <div className="grid lg:grid-cols-[0.38fr_0.62fr]">

           {/* LEFT — HOW AIRA WORKS */}

<div className="p-6 sm:p-9 lg:p-12">

  {/* AIRA IDENTITY */}

  <div className="flex items-center gap-2">
    <div
      className="
        flex h-10 w-10 items-center justify-center
        border border-[#9B6CFF]/30
        bg-[#9B6CFF]/[0.02]
        transition-all duration-500
        hover:border-[#9B6CFF]/60
        hover:bg-[#9B6CFF]/[0.06]
        hover:shadow-[0_0_25px_rgba(155,108,255,0.12)]
      "
    >
      <Sparkles
        size={16}
        strokeWidth={1.2}
        className="text-[#9B6CFF]"
      />
    </div>

    <div>
      <p className="text-[12px] font-medium text-[#D8D8D8]">
        AIRA
      </p>

      <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-[#555]">
        AI Project Assistant · AYORIX
      </p>
    </div>
  </div>

  {/* HOW AIRA HELPS */}

  <div className="mt-12">
    <p className="text-[9px] uppercase tracking-[0.18em] text-[#444]">
      What happens here
    </p>

    <div className="mt-7 space-y-8">

      {/* DISCOVER */}

      <div className="flex gap-4">
        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/[0.10]">
          <MessageCircle
            size={14}
            strokeWidth={1.2}
            className="text-[#777]"
          />
        </div>

        <div>
          <p className="text-[12px] text-[#BDBDBD]">
            Start with your idea
          </p>

          <p className="mt-2 text-[11px] leading-[1.7] text-[#555]">
            Tell AIRA what you want to build. You
            can start with as little or as much detail
            as you have.
          </p>
        </div>
      </div>

      {/* UNDERSTAND */}

      <div className="flex gap-4">
        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/[0.10]">
          <Brain
            size={14}
            strokeWidth={1.2}
            className="text-[#777]"
          />
        </div>

        <div>
          <p className="text-[12px] text-[#BDBDBD]">
            Build the requirements
          </p>

          <p className="mt-2 text-[11px] leading-[1.7] text-[#555]">
            AIRA asks the right questions to understand
            your business, audience, goals and project
            requirements.
          </p>
        </div>
      </div>

      {/* RECOMMEND */}

      <div className="flex gap-4">
        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/[0.10]">
          <Lightbulb
            size={14}
            strokeWidth={1.2}
            className="text-[#777]"
          />
        </div>

        <div>
          <p className="text-[12px] text-[#BDBDBD]">
            Get a clear direction
          </p>

          <p className="mt-2 text-[11px] leading-[1.7] text-[#555]">
            Based on your answers, AIRA helps shape
            the technology, features and direction
            for your project.
          </p>
        </div>
      </div>

    </div>
  </div>

  {/* PRINCIPLE */}

  <div className="mt-12 border-t border-white/[0.08] pt-6">
    <p className="text-[8px] uppercase tracking-[0.18em] text-[#444]">
      No technical knowledge required
    </p>

    <p className="mt-3 max-w-[280px] text-[11px] leading-[1.8] text-[#555]">
      You explain the idea.
      <br />
      AIRA helps define the project.
    </p>
  </div>

</div>

{/* RIGHT — PREMIUM AIRA CONSOLE */}

<div className="relative lg:pl-5">

  {/* Ambient edge */}

  <div className="pointer-events-none absolute -inset-3 rounded-[14px] bg-[#9B6CFF]/[0.025] blur-2xl" />

<div
  className="
    relative
    flex
    h-[560px]
    min-h-0
    flex-col
    overflow-hidden
    rounded-[10px]
    border
    border-white/[0.12]
    bg-[#080808]
    shadow-[0_30px_100px_rgba(0,0,0,0.55)]
    animate-[airaCardIn_1s_cubic-bezier(0.16,1,0.3,1)]
    sm:h-[600px]
  "
>

    {/* TOP ACCENT */}

    <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9B6CFF]/60 to-transparent" />


    {/* HEADER */}

    <div className="relative px-6 pt-6 sm:px-7">

      <div
        className="
          flex
          items-center
          justify-between
          rounded-[6px]
          border
          border-white/[0.08]
          bg-[#0C0C0C]
          px-4
          py-3.5
        "
      >

        <div className="flex items-center gap-3">

          <div
            className="
              relative
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-[4px]
              border
              border-[#9B6CFF]/30
              bg-[#9B6CFF]/[0.035]
            "
          >

            <Bot
              size={15}
              strokeWidth={1.15}
              className="text-[#9B6CFF]"
            />

            <span className="absolute -right-1 -top-1 h-2 w-2  border-[#080808] " />

          </div>


          <div>

            <div className="flex items-center gap-2">

              <p className="text-[12px] font-medium tracking-[0.01em] text-[#E5E5E5]">
                AIRA
              </p>

              

            </div>

            <p className="mt-1 text-[8px] uppercase tracking-[0.17em] text-[#505050]">
              AI Project Assistant · AYORIX
            </p>

          </div>

        </div>


        <div className="flex items-center gap-2">

          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" />

          <span className="text-[8px] uppercase tracking-[0.17em] text-[#555]">
            Online
          </span>

        </div>

      </div>

    </div>


    

    {/* CONVERSATION AREA */}

    <div
      ref={messagesRef}
      className="
        aira-scroll-area
        min-h-0
        flex-1
        space-y-7
        overflow-y-auto
        px-6
        py-7
        sm:px-7
        sm:py-8
        [scrollbar-width:none]
        [-ms-overflow-style:none]
        [&::-webkit-scrollbar]:hidden
      "
    >

      {messages.map((message) => (
  <div
    key={message.id}
    className={`
      aira-message
      flex
      animate-[airaMessageIn_0.5s_cubic-bezier(0.16,1,0.3,1)]
      ${
        message.role === "user"
          ? "justify-end"
          : "justify-start"
      }
    `}
  >
    <div
      className={`
        ${
          message.role === "user"
            ? `
              max-w-[78%]
              rounded-[6px]
              border
              border-white/[0.09]
              bg-[#111111]
              px-4
              py-3
            `
            : "max-w-[88%] sm:max-w-[78%]"
        }
      `}
    >
      {/* AIRA LABEL */}

      {message.role === "aira" && (
        <div className="mb-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9B6CFF]" />

          <span className="text-[8px] uppercase tracking-[0.18em] text-[#555]">
            AIRA
          </span>
        </div>
      )}

      {/* MESSAGE */}

      <p
        className={`
          text-[13px]
          font-light
          leading-[1.85]
          ${
            message.role === "user"
              ? "text-[#C7C7C7]"
              : "text-[#949494]"
          }
        `}
      >
        {message.text}
      </p>

      {/* OPTIONS */}

      {message.role === "aira" &&
        message.options &&
        message.options.length > 0 && (
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {message.options.map((option) => {
                const isMultiSelectQuestion =
                  message.text
                    .toLowerCase()
                    .includes("functionality") ||
                  message.text
                    .toLowerCase()
                    .includes("features") ||
                  message.text
                    .toLowerCase()
                    .includes("technology") ||
                  message.text
                    .toLowerCase()
                    .includes("tech") ||
                  message.text
                    .toLowerCase()
                    .includes("audience");

                const isSelected =
                  multiSelect.includes(option);

                {/* NORMAL OPTION */}

                if (!isMultiSelectQuestion) {
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isTyping}
                      onClick={() => {
                        if (option === "Other") {
                          setCustomOptionField(
                            message.text
                          );
                          setCustomOptionInput("");
                          return;
                        }

                        sendMessage(option);
                      }}
                      className="
                        rounded-[4px]
                        border
                        border-white/[0.10]
                        bg-[#0A0A0A]
                        px-3
                        py-2
                        text-[10px]
                        text-[#777]
                        transition-all
                        duration-300
                        hover:border-[#9B6CFF]/50
                        hover:bg-[#9B6CFF]/[0.05]
                        hover:text-[#D8D8D8]
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                      "
                    >
                      {option}
                    </button>
                  );
                }

                {/* MULTI SELECT OPTION */}

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={isTyping}
                    onClick={() => {
                      setMultiSelect((current) =>
                        current.includes(option)
                          ? current.filter(
                              (item) =>
                                item !== option
                            )
                          : [
                              ...current,
                              option,
                            ]
                      );
                    }}
                    className={`
                      rounded-[4px]
                      border
                      px-3
                      py-2
                      text-[10px]
                      transition-all
                      duration-300
                      ${
                        isSelected
                          ? `
                            border-[#9B6CFF]/60
                            bg-[#9B6CFF]/[0.10]
                            text-[#D8D8D8]
                          `
                          : `
                            border-white/[0.10]
                            bg-[#0A0A0A]
                            text-[#777]
                            hover:border-[#9B6CFF]/50
                            hover:bg-[#9B6CFF]/[0.05]
                            hover:text-[#D8D8D8]
                          `
                      }
                    `}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {/* CONTINUE FOR MULTI SELECT */}

            {(
              message.text
                .toLowerCase()
                .includes("functionality") ||
              message.text
                .toLowerCase()
                .includes("features") ||
              message.text
                .toLowerCase()
                .includes("technology") ||
              message.text
                .toLowerCase()
                .includes("tech") ||
              message.text
                .toLowerCase()
                .includes("audience")
            ) &&
              multiSelect.length > 0 && (
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => {
                    const selected = [
                      ...multiSelect,
                    ];

                    setMultiSelect([]);

                    sendMessage(
                      selected.join(", ")
                    );
                  }}
                  className="
                    mt-4
                    rounded-[4px]
                    border
                    border-[#9B6CFF]/40
                    bg-[#9B6CFF]/[0.08]
                    px-4
                    py-2.5
                    text-[10px]
                    uppercase
                    tracking-[0.12em]
                    text-[#BFA7FF]
                    transition-all
                    duration-300
                    hover:border-[#9B6CFF]
                    hover:bg-[#9B6CFF]/[0.14]
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                  "
                >
                  Continue
                </button>
              )}
          </div>
        )}

      {/* ================================================= */}
      {/* OTHER — CUSTOM INPUT */}
      {/* ================================================= */}

    </div>
  </div>
))}


      {/* THINKING */}

      {isTyping && (

        <div className="aira-message flex items-center gap-3">

          <div className="flex items-center gap-1">

            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#9B6CFF]" />

            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#9B6CFF] [animation-delay:150ms]" />

            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#9B6CFF] [animation-delay:300ms]" />

          </div>

          <span className="text-[8px] uppercase tracking-[0.17em] text-[#444]">
            AIRA is thinking
          </span>

        </div>

      )}

    </div>


    {/* INPUT CONSOLE */}

    <div className="border-t border-white/[0.08] bg-[#070707] px-6 py-5 sm:px-7">

      <form
        onSubmit={handleSubmit}
        className={`
          relative
          flex
          items-center
          gap-3
          rounded-[6px]
          border
          px-3
          py-2.5
          transition-all
          duration-300
          ${
            isFocused
              ? "border-[#9B6CFF]/50 bg-[#0C0C0C]"
              : "border-white/[0.09] bg-[#0A0A0A]"
          }
        `}
      >

        {/* INPUT ICON */}

        <div className="hidden h-7 w-7 items-center justify-center border border-white/[0.06] sm:flex">

          <Sparkles
            size={12}
            strokeWidth={1.2}
            className="text-[#555]"
          />

        </div>


        <input
  ref={inputRef}
  value={input}
          onChange={(event) =>
            setInput(event.target.value)
          }
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
         placeholder={
  customOptionField
    ? "Please specify..."
    : "Tell AIRA about your idea..."
}
          disabled={isTyping}
          className="
            min-w-0
            flex-1
            bg-transparent
            text-[13px]
            font-light
            text-[#D8D8D8]
            outline-none
            placeholder:text-[#414141]
          "
        />


        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          aria-label="Send message"
          className="
            group
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-[4px]
            border
            border-white/[0.10]
            bg-[#0F0F0F]
            text-[#777]
            transition-all
            duration-300
            hover:border-[#9B6CFF]
            hover:bg-[#9B6CFF]
            hover:text-black
            disabled:cursor-not-allowed
            disabled:opacity-25
          "
        >

          <ArrowUpRight
            size={15}
            strokeWidth={1.25}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-0.5
              group-hover:-translate-y-0.5
            "
          />

        </button>

      </form>


      <div className="mt-3 flex items-center justify-between">

        <p className="text-[8px] uppercase tracking-[0.15em] text-[#333]">
          Start anywhere · AIRA will guide the conversation
        </p>

        <span className="hidden text-[7px] uppercase tracking-[0.18em] text-[#292929] sm:block">
          SECURE SESSION
        </span>

      </div>

    </div>

  </div>

</div>
          </div>
        </div>

        {/* BOTTOM LINE */}

        <div className="mt-10 flex items-center gap-4">
          <span className="h-[5px] w-[5px] rounded-full bg-[#9B6CFF]" />

          <span className="text-[9px] uppercase tracking-[0.22em] text-[#444]">
            From an idea to a clearer project direction.
          </span>
        </div>
      </div>

      <div className="h-px w-full bg-white/[0.12]" />
    </section>
  );
}
