import type { FormEvent } from "react";
import { useState } from "react";

import {
  api,
  type ChatMessage,
} from "../../services/api";

const SESSION_ID =
  "demo-user-001";

export default function Assistant() {
  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState<ChatMessage[]>([]);

  const [loading, setLoading] =
    useState(false);

  function renderMessage(
    text: string,
  ) {
    const parts =
      text.split(
        /(https?:\/\/[^\s]+)/g,
      );

    return parts.map(
      (part, index) => {
        if (
          part.startsWith(
            "https://",
          ) ||
          part.startsWith(
            "http://",
          )
        ) {
          return (
            <a
              key={index}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
            >
              {part}
            </a>
          );
        }

        return (
          <span key={index}>
            {part}
          </span>
        );
      },
    );
  }

  async function sendMessage(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const cleanMessage =
      message.trim();

    if (
      !cleanMessage ||
      loading
    ) {
      return;
    }

    const userMessage: ChatMessage =
      {
        role: "user",
        content: cleanMessage,
      };

    const nextMessages = [
      ...messages,
      userMessage,
    ];

    setMessages(
      nextMessages,
    );

    setMessage("");
    setLoading(true);

    try {
      const data =
        await api.chat(
          cleanMessage,
          messages,
          SESSION_ID,
        );

      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            data.answer ||
            "Bhai, abhi response generate nahi ho paaya.",
        },
      ]);
    } catch (error) {
      console.error(
        "Assistant error:",
        error,
      );

      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? `⚠️ ${error.message}`
              : "⚠️ Digital Saathi se connection nahi ho paaya.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSuggestion(
    text: string,
  ) {
    setMessage(text);

    setTimeout(() => {
      document
        .getElementById(
          "assistant-chat-input",
        )
        ?.focus();
    }, 0);
  }

  function scrollToAssistant() {
    document
      .getElementById(
        "assistant-chat",
      )
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

    setTimeout(() => {
      document
        .getElementById(
          "assistant-chat-input",
        )
        ?.focus();
    }, 500);
  }

  return (
    <section
      id="assistant"
      className="ds-section relative overflow-hidden"
    >
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[140px]" />

      <div className="ds-container relative z-10">
        <div className="overflow-hidden rounded-[32px] border border-cyan-300/15 bg-gradient-to-br from-cyan-300/[0.08] via-white/[0.03] to-purple-500/[0.06] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.3)] md:p-10 lg:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="ds-eyebrow">
                🤖 AI Government Assistant
              </span>

              <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
                Government help,
                <span className="block text-cyan-300">
                  without the headache.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/50">
                Scholarships, schemes, documents,
                eligibility aur citizen services —
                simple Hinglish mein.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Government Schemes",
                  "Scholarships",
                  "Documents",
                  "Eligibility",
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      handleSuggestion(
                        `Tell me about ${item.toLowerCase()} in India.`,
                      )
                    }
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/60 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-200"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={scrollToAssistant}
                className="mt-9 rounded-2xl bg-cyan-300 px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-cyan-200"
              >
                Ask Digital Saathi →
              </button>
            </div>

            <div
              id="assistant-chat"
              className="ds-card overflow-hidden p-5"
            >
              <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10">
                  🤖
                </div>

                <div>
                  <div className="text-sm font-bold text-white">
                    Digital Saathi
                  </div>

                  <div className="text-xs text-emerald-300">
                    ● Online
                  </div>
                </div>
              </div>

              <div className="max-h-[420px] min-h-[220px] space-y-4 overflow-y-auto pr-2">
                {messages.length === 0 && (
                  <>
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-cyan-300 px-4 py-3 text-sm font-medium text-black">
                      Haan bhai 👋
                      Scholarships, schemes
                      aur documents ke baare
                      mein poochh.
                    </div>

                    <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-6 text-white/65">
                      Example:
                      <br />
                      <span className="text-cyan-200">
                        Meri 84% hai, OBC-NCL
                        hu, MP se hu, mere
                        liye scholarships bata.
                      </span>
                    </div>
                  </>
                )}

                {messages.map(
                  (chat, index) => (
                    <div
                      key={`${chat.role}-${index}`}
                      className={
                        chat.role === "user"
                          ? "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-cyan-300 px-4 py-3 text-sm font-medium text-black"
                          : "max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-6 text-white/70"
                      }
                    >
                      {chat.role ===
                      "assistant"
                        ? renderMessage(
                            chat.content,
                          )
                        : chat.content}
                    </div>
                  ),
                )}

                {loading && (
                  <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/50">
                    Digital Saathi is thinking...
                  </div>
                )}
              </div>

              <form
                onSubmit={sendMessage}
                className="mt-6 flex gap-2 rounded-2xl border border-white/10 bg-black/20 p-2"
              >
                <input
                  id="assistant-chat-input"
                  value={message}
                  onChange={(event) =>
                    setMessage(
                      event.target.value,
                    )
                  }
                  disabled={loading}
                  type="text"
                  placeholder="Ask anything..."
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
                />

                <button
                  type="submit"
                  disabled={
                    !message.trim() ||
                    loading
                  }
                  className="rounded-xl bg-cyan-300 px-4 py-2 font-bold text-black transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {loading
                    ? "..."
                    : "→"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}