export const TUMBLER_LITERS = 1.2;
export const SUCCESS_TARGET_TUMBLERS = 1.5;
export const BONUS_TARGET_TUMBLERS = 2;
export const SUCCESS_TARGET_LITERS = TUMBLER_LITERS * SUCCESS_TARGET_TUMBLERS;
export const BONUS_TARGET_LITERS = TUMBLER_LITERS * BONUS_TARGET_TUMBLERS;

export const moodOptions = [
  "😊 Fresh",
  "😴 Tired",
  "😌 Calm",
  "🤕 Headache",
  "✨ Energetic",
  "🥰 Happy",
];

export const dailyMessages = [
  "Drashti, your body says thank you 💙",
  "Glow level increasing ✨",
  "Water first, overthinking later 😄",
  "Hydration Queen in progress 👑",
  "Tiny sip, big self-care win 🌊",
  "Someone wants you to stay healthy… 👀",
  "Your tumbler is not decoration, bestie 😄",
  "Healthy Drashti = Happy Drashti ✨",
];

export function getLevel(tumblers) {
  if (tumblers >= 2) {
    return {
      label: "Hydration Queen",
      emoji: "👑",
      className: "level-queen",
      note: "Bonus target unlocked!",
    };
  }

  if (tumblers >= 1.5) {
    return {
      label: "Goal Achieved",
      emoji: "🎯",
      className: "level-goal",
      note: "Perfect daily target completed.",
    };
  }

  if (tumblers >= 1) {
    return {
      label: "Good Job",
      emoji: "👍",
      className: "level-good",
      note: "Almost there, keep sipping.",
    };
  }

  if (tumblers > 0) {
    return {
      label: "Getting Started",
      emoji: "💧",
      className: "level-started",
      note: "Nice start for today.",
    };
  }

  return {
    label: "Start Today",
    emoji: "🌱",
    className: "level-start",
    note: "Your tumbler is waiting.",
  };
}
