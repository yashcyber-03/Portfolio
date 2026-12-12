export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: "#111111", ink: "#F5F3ED", mute: "#999999", lime: "#C5F36B", card: "#1B1B1B", line: "#303030" },
      fontFamily: { display: ["Anton", "Impact", "sans-serif"], sans: ["Inter", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
