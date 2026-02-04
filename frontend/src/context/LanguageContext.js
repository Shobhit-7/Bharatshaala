import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("hi");
  const [isLoading, setIsLoading] = useState(false);

  const languages = [
    { code: "hi", name: "हिंदी" },
    { code: "en", name: "English" }
  ];

  const translations = {
    hi: {
      home: "होम",
      login: "लॉगिन",
      signup: "साइन अप",
      logout: "लॉग आउट",
      welcome: "भारतशाला में आपका स्वागत है",
      heroText: "छात्रों द्वारा, छात्रों के लिए बनाया गया प्लेटफॉर्म",
      about: "हमारे बारे में",
      contact: "संपर्क करें",
      addToCart: "कार्ट में जोड़ें",
      buyNow: "अभी खरीदें"
    },

    en: {
      home: "Home",
      login: "Login",
      signup: "Sign Up",
      logout: "Logout",
      welcome: "Welcome to Bharatshaala",
      heroText: "A platform built by students, for students",
      about: "About Us",
      contact: "Contact",
      addToCart: "Add to Cart",
      buyNow: "Buy Now"
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("bharatshaala_language");
    if (saved) setLanguage(saved);
  }, []);

  const changeLanguage = async (lang) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setLanguage(lang);
    localStorage.setItem("bharatshaala_language", lang);
    setIsLoading(false);
  };

  const t = (key) => translations[language]?.[key] || key;

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, isLoading }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
