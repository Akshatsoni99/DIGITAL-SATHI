import { schemes } from "../data/schemes.js";
import { scholarships } from "../data/scholarships.js";
import { documents } from "../data/documents.js";

export function localAssistant(message, profile = null) {
  const q = String(message || "")
    .toLowerCase()
    .trim();

  if (
    q.includes("hi") ||
    q.includes("hello") ||
    q === "hey" ||
    q.includes("namaste")
  ) {
    return [
      "👋 Haan bhai, Digital Saathi yahin hai.",
      "",
      "Main scholarships, government schemes aur documents ke related help kar sakta hoon.",
      "",
      "Tu apni profile details bhi bhej sakta hai.",
    ].join("\n");
  }

  if (
    q.includes("scholarship") ||
    q.includes("scholarships") ||
    q.includes("छात्रवृत्ति")
  ) {
    if (!profile) {
      return [
        "🎓 Bhai scholarship matching kar sakte hain.",
        "",
        "Bas apni State, Category, Income, Percentage, Education level aur Course bata de.",
      ].join("\n");
    }

    return [
      "🎓 Bhai, tere saved profile ke according scholarship matching available hai.",
      "",
      `📍 State: ${profile.state || "Not provided"}`,
      `🎓 Category: ${profile.category || "Not provided"}`,
      `📊 Percentage: ${profile.boardPercentage ?? "Not provided"}%`,
      `💰 Family income: ₹${profile.familyIncome ?? "Not provided"}`,
      `📚 Education: ${profile.educationLevel || "Not provided"}`,
      `💻 Course: ${profile.course || "Not provided"}`,
      "",
      "Main stored database criteria ke according opportunities ko narrow karta hoon.",
      "",
      "⚠️ Final eligibility official portal par verify karna zaroori hai.",
    ].join("\n");
  }

  if (
    q.includes("scheme") ||
    q.includes("schemes") ||
    q.includes("yojana") ||
    q.includes("योजना")
  ) {
    return [
      "🏛️ Bhai, current government-scheme records:",
      "",
      ...schemes.map((item, index) => `${index + 1}. ${item.name}`),
      "",
      "Official portal par current eligibility aur application information verify karna.",
    ].join("\n");
  }

  if (
    q.includes("document") ||
    q.includes("documents") ||
    q.includes("certificate")
  ) {
    return [
      "📄 Common document categories:",
      "",
      ...documents.map((item, index) => `${index + 1}. ${item.name}`),
      "",
      "Exact requirement particular scheme/service ke according change ho sakti hai.",
    ].join("\n");
  }

  return [
    "🤖 Haan bhai, Digital Saathi connected hai.",
    "",
    "Tu mujhse directly poochh:",
    "• Mere liye scholarships bata",
    "• OBC-NCL MP student ke liye kya hai?",
    "• Government schemes bata",
    "• Ye document kis kaam aata hai?",
  ].join("\n");
}
