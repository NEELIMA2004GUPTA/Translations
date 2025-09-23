import i18n from "i18next";
import { initReactI18next } from "react-i18next";


const resources = {
  en: {
    translation: {
      welcome: "Welcome to React",
      login: "Login",
      logout: "Logout"
    }
  },
  fr: {
    translation: {
      welcome: "Bienvenue à React",
      login: "Connexion",
      logout: "Déconnexion"
    }
  },
  hi: {
    translation: {
      welcome: "React में आपका स्वागत है",
      login: "लॉगिन",
      logout: "लॉगआउट"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", 
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
