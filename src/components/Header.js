import React, { useState } from "react";
import { Link } from "react-router-dom";
import { connect } from "react-redux";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import Menu, { MenuItem } from "./Menu";
import { logout } from "../firebase/auth";
import getEmailPrefix from "../utils/getEmailPrefix";
import { 
  BarChart2, 
  Settings as SettingsIcon, 
  User, 
  LogOut, 
  LogIn, 
  UserPlus, 
  HelpCircle,
  Cookie,
  Shield,
  Scale,
  AlertTriangle,
  Info,
  Sun,
  Moon,
  Globe,
  Check
} from "lucide-react";

function HeaderButton({ icon: IconComponent, children, onClick }) {
  return (
    <button 
      className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 active:translate-y-[1px] transition-all duration-100 text-sm font-medium text-white border border-white/10 shadow-sm"
      onClick={onClick}
    >
      {!!IconComponent && <IconComponent className="w-4 h-4" />}
      {!!children && <span className="hidden md:inline">{children}</span>}
    </button>
  );
}

const Header = (props) => {
  const { t, i18n } = useTranslation();
  const [showLanguageSelect, setShowLanguageSelect] = useState(false);

  const GetName = () => {
    if (props?.timerSlice?.user?.displayName)
      return props?.timerSlice?.user?.displayName;
    else if (
      !props?.timerSlice?.user?.displayName &&
      props?.timerSlice?.user?.uid
    )
      return getEmailPrefix(props?.timerSlice?.user?.email);
    else return t("app.login");
  };

  const renderMenuButton = (onClick) => (
    <HeaderButton icon={User} onClick={onClick}>
      {GetName()}
    </HeaderButton>
  );

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setShowLanguageSelect(false);
  };

  const currentLang = i18n.resolvedLanguage || "en";

  return (
    <header className="w-full max-w-2xl mx-auto px-4 border-b border-white/10">
      <div className="flex justify-between items-center h-16 w-full">
        <Logo />
        <ul className="flex items-center gap-3">
          <li>
            <HeaderButton 
              icon={props.currentTheme === "dark" ? Sun : Moon} 
              onClick={props.toggleTheme}
            />
          </li>
          <li>
            <Link to="/report">
              <HeaderButton icon={BarChart2}>{t("app.report")}</HeaderButton>
            </Link>
          </li>
          <li>
            <Link to="/settings">
              <HeaderButton icon={SettingsIcon}>{t("app.setting")}</HeaderButton>
            </Link>
          </li>
          <li>
            <Menu menuButton={renderMenuButton}>
              {!showLanguageSelect ? (
                <>
                  {!props.timerSlice.user.uid && (
                    <>
                      <Link to="/login" className="dismiss-on-click">
                        <MenuItem icon={LogIn}>{t("app.login")}</MenuItem>
                      </Link>
                      <Link to="/register" className="dismiss-on-click">
                        <MenuItem icon={UserPlus}>{t("app.createAccount")}</MenuItem>
                      </Link>
                    </>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowLanguageSelect(true);
                    }}
                    className="flex items-center justify-between w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors text-left font-normal"
                  >
                    <span className="flex items-center gap-2.5">
                      <Globe className="w-4 h-4 text-slate-500" />
                      <span>{t("app.language")}</span>
                    </span>
                    <span className="text-xs text-slate-400 capitalize">{currentLang}</span>
                  </button>

                  <Link to="/about" className="dismiss-on-click">
                    <MenuItem icon={Info}>{t("app.aboutCreator")}</MenuItem>
                  </Link>
                  <Link to="/privacy" className="dismiss-on-click">
                    <MenuItem icon={Shield}>{t("app.privacyPolicy")}</MenuItem>
                  </Link>
                  <Link to="/terms" className="dismiss-on-click">
                    <MenuItem icon={Scale}>{t("app.termsOfUse")}</MenuItem>
                  </Link>
                  <Link to="/cookies" className="dismiss-on-click">
                    <MenuItem icon={Cookie}>{t("app.cookiePolicy")}</MenuItem>
                  </Link>
                  <Link to="/responsibility" className="dismiss-on-click">
                    <MenuItem icon={AlertTriangle}>{t("app.responsibility")}</MenuItem>
                  </Link>

                  <a target="_blank" rel="noopener noreferrer" href="https://bkappi.com/dicas/tecnica-pomodoro-uma-opcao-simples-para-focar-e-aumentar-a-produtividade/" className="dismiss-on-click">
                    <MenuItem icon={HelpCircle}>{t("app.learnPomodoro")}</MenuItem>
                  </a>

                  {props.timerSlice.user.uid && (
                    <div className="dismiss-on-click">
                      <MenuItem icon={LogOut} onClick={logout}>
                        {t("app.logout")}
                      </MenuItem>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col">
                  <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                    {t("app.language")}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); changeLanguage("en"); }}
                    className="flex items-center justify-between px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 dismiss-on-click"
                  >
                    <span>English</span>
                    {currentLang.startsWith("en") && <Check className="w-4 h-4 text-pomodoro" />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); changeLanguage("pt"); }}
                    className="flex items-center justify-between px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 dismiss-on-click"
                  >
                    <span>Português</span>
                    {currentLang.startsWith("pt") && <Check className="w-4 h-4 text-pomodoro" />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); changeLanguage("es"); }}
                    className="flex items-center justify-between px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 dismiss-on-click"
                  >
                    <span>Español</span>
                    {currentLang.startsWith("es") && <Check className="w-4 h-4 text-pomodoro" />}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowLanguageSelect(false);
                    }}
                    className="px-3 py-1.5 text-xs text-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-medium border-t border-slate-100 dark:border-slate-800 mt-1"
                  >
                    ← Voltar
                  </button>
                </div>
              )}
            </Menu>
          </li>
        </ul>
      </div>
    </header>
  );
};

const ConnectedHeader = connect((state) => {
  return {
    timerSlice: state.timer,
  };
})(Header);

export default ConnectedHeader;
