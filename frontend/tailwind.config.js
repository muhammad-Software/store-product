import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ["index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      "forest",
      "light",
      "dark",
      "synthwave",
      "retro",
      "cyberpunk",
      "valentine",
      "aqua",
      "lofi",
      "pastel",
      "luxury",
      "dracula",
      "autumn",
      "business",
      "night",
      "coffee",
    ],
  },
}

