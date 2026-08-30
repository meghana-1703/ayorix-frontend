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

export default function AiraChat() {
  const [messages, setMessages] =
    useState<Message[]>(initialMessages);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const [customOptionField, setCustomOptionField] =
    useState<string | null>(null);

  const [customOptionInput, setCustomOptionInput] = useState("");

  const [conversationId, setConversationId] =
    useState<string | null>(null);

  const [clientId, setClientId] =
    useState<string | null>(null);

  const [workflow, setWorkflow] =
    useState<AiraWorkflow | null>(null);

  const [multiSelect, setMultiSelect] =
    useState<string[]>([]);

  const messagesRef =
    useRef<HTMLDivElement | null>(null);

  const inputRef =
    useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!messagesRef.current) return;

    messagesRef.current.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  // Restore existing AIRA session
  useEffect(() => {
    const storedConversationId =
      localStorage.getItem("aira_conversation_id");

    const storedClientId =
      localStorage.getItem("aira_client_id");

    if (storedConversationId && storedClientId) {
      setConversationId(storedConversationId);
      setClientId(storedClientId);
    }
  }, []);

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
    const trimmedValue = value.trim();

    if (!trimmedValue || isTyping) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      text: trimmedValue,
    };

    setMessages((current) => [
      ...current,
      userMessage,
    ]);

    setInput("");
    setCustomOptionField(null);
    setCustomOptionInput("");
    setIsTyping(true);

    try {
      const body: {
        message: string;
        conversationId?: string;
        clientId?: string;
      } = {
        message: trimmedValue,
      };

      if (conversationId) {
        body.conversationId = conversationId;
      }

      if (clientId) {
        body.clientId = clientId;
      }

      const response = await fetch(
        `${
          process.env.NEXT_PUBLIC_API_URL ??
          "https://ayorix-backend.onrender.com"
        }/aira/chat`,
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

  const isMultiSelectQuestion = (
    text: string
  ) => {
    const lowerText = text.toLowerCase();

    return (
      lowerText.includes("functionality") ||
      lowerText.includes("features") ||
      lowerText.includes("technology") ||
      lowerText.includes("tech") ||
      lowerText.includes("audience")
    );
  };

  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-[10px] border border-white/[0.12] bg-[#080808] text-white shadow-[0_30px_100px_rgba(0,0,0,0.55)]">

      {/* TOP ACCENT */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9B6CFF]/60 to-transparent" />

      {/* HEADER */}
      <div className="relative px-5 pt-5 sm:px-6">
        <div className="flex items-center justify-between rounded-[6px] border border-white/[0.08] bg-[#0C0C0C] px-4 py-3.5">

          <div className="flex items-center gap-3">

            <div className="relative flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#9B6CFF]/30 bg-[#9B6CFF]/[0.035]">
              <Bot
                size={15}
                strokeWidth={1.15}
                className="text-[#9B6CFF]"
              />
            </div>

            <div>
              <p className="text-[12px] font-medium tracking-[0.01em] text-[#E5E5E5]">
                AIRA
              </p>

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

      {/* CONVERSATION */}
      <div
        ref={messagesRef}
        className="
          aira-scroll-area
          min-h-0
          flex-1
          space-y-7
          overflow-y-auto
          px-5
          py-7
          sm:px-6
          sm:py-8
          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden
        "
      >

        {messages.map((message) => {
          const multiSelectQuestion =
            message.role === "aira" &&
            isMultiSelectQuestion(message.text);

          return (
            <div
              key={message.id}
              className={`aira-message flex animate-[airaMessageIn_0.5s_cubic-bezier(0.16,1,0.3,1)] ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={
                  message.role === "user"
                    ? "max-w-[78%] rounded-[6px] border border-white/[0.09] bg-[#111111] px-4 py-3"
                    : "max-w-[88%] sm:max-w-[78%]"
                }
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
                  className={`text-[13px] font-light leading-[1.85] ${
                    message.role === "user"
                      ? "text-[#C7C7C7]"
                      : "text-[#949494]"
                  }`}
                >
                  {message.text}
                </p>

                {/* OPTIONS */}
                {message.role === "aira" &&
                  message.options &&
                  message.options.length > 0 && (
                    <div className="mt-4">

                      <div className="flex flex-wrap gap-2">

                        {message.options.map(
                          (option) => {

                            const isSelected =
                              multiSelect.includes(
                                option
                              );

                            if (
                              !multiSelectQuestion
                            ) {
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  disabled={isTyping}
                                  onClick={() => {
                                    if (
                                      option ===
                                      "Other"
                                    ) {
                                      setCustomOptionField(
                                        message.text
                                      );

                                      setCustomOptionInput(
                                        ""
                                      );

                                      inputRef.current?.focus();

                                      return;
                                    }

                                    sendMessage(
                                      option
                                    );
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

                            return (
                              <button
                                key={option}
                                type="button"
                                disabled={isTyping}
                                onClick={() => {
                                  setMultiSelect(
                                    (current) =>
                                      current.includes(
                                        option
                                      )
                                        ? current.filter(
                                            (
                                              item
                                            ) =>
                                              item !==
                                              option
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
                                      ? "border-[#9B6CFF]/60 bg-[#9B6CFF]/[0.10] text-[#D8D8D8]"
                                      : "border-white/[0.10] bg-[#0A0A0A] text-[#777] hover:border-[#9B6CFF]/50 hover:bg-[#9B6CFF]/[0.05] hover:text-[#D8D8D8]"
                                  }
                                `}
                              >
                                {option}
                              </button>
                            );
                          }
                        )}

                      </div>

                      {/* MULTI SELECT CONTINUE */}
                      {multiSelectQuestion &&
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
                                selected.join(
                                  ", "
                                )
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
              </div>
            </div>
          );
        })}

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

      {/* INPUT */}
      <div className="border-t border-white/[0.08] bg-[#070707] px-5 py-5 sm:px-6">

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

          <div className="hidden h-7 w-7 items-center justify-center border border-white/[0.06] sm:flex">
            <Sparkles
              size={12}
              strokeWidth={1.2}
              className="text-[#555]"
            />
          </div>

          <input
            ref={inputRef}
            value={
              customOptionField
                ? customOptionInput
                : input
            }
            onChange={(event) => {
              if (customOptionField) {
                setCustomOptionInput(
                  event.target.value
                );
              } else {
                setInput(event.target.value);
              }
            }}
            onFocus={() =>
              setIsFocused(true)
            }
            onBlur={() =>
              setIsFocused(false)
            }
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
            disabled={
              !(
                customOptionField
                  ? customOptionInput.trim()
                  : input.trim()
              ) || isTyping
            }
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
  );
}