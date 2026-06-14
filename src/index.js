import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import "./i18n";
import App from "./App";
import Settings from "./components/Settings";
import Report from "./components/Report";
import EmailLogin from "./components/EmailLogin";
import store from "./redux/store";
import EmailRegister from "./components/EmailRegister";
import Forgot from "./components/Forgot";
import AboutCreator from "./components/AboutCreator";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfUse from "./components/TermsOfUse";
import CookiePolicy from "./components/CookiePolicy";
import ResponsibilityPolicy from "./components/ResponsibilityPolicy";

function Main() {
  return (
    <Provider store={store}>
      <Router>
        <App />
        <Routes>
          <Route path="/login" element={<EmailLogin />} />
          <Route path="/register" element={<EmailRegister />} />
          <Route path="/forgot" element={<Forgot />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/report" element={<Report />} />
          <Route path="/about" element={<AboutCreator />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/responsibility" element={<ResponsibilityPolicy />} />
          <Route path="*" element={null} />
        </Routes>
      </Router>
    </Provider>
  );
}

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<Main />);
