import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeContextProvider = ({ children }) => {
  // ambil warna yang terakhir dipilih
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? JSON.parse(saved) : { name: "theme-green", color: "#299D91" };
  });

  // simpan setiap kali warna diganti
  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {/* tema berlaku untuk semua halaman */}
      <div className={theme.name}>{children}</div>
    </ThemeContext.Provider>
  );
};