

export const env = {
  apiBase: import.meta.env.VITE_API_BASE ,
};

if (!import.meta.env.VITE_API_BASE) {
  console.warn(
    `VITE_API_BASE is not set in environment variables. Using fallback".`,
  );
}
