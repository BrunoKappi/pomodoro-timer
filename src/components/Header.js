import { useCallback } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import Icon from "./Icon";
import classes from "./Header.module.css";
import Menu, { MenuItem } from "./Menu";
import GoogleLogo from "../assets/google-black.png";
import EmailLogo from "../assets/envelope-black.png";
import LogoutIcon from "../assets/logout.png";
import LoginIcon from "../assets/login.png";
import CreateAccontIcon from "../assets/createAccount.png";
import { logout, signInWithGoogle } from "../firebase/auth";
import { connect } from "react-redux";
import getEmailPrefix from "../utils/getEmailPrefix";

function Button({ icon, children, onClick }) {
  return (
    <button className={classes.button} onClick={onClick}>
      <Icon name={icon} />
      <span className={classes.label}>{children}</span>
    </button>
  );
}

const Header = (props) => {
  const GetName = () => {
    if (props?.timerSlice?.user?.displayName)
      return props?.timerSlice?.user?.displayName;
    else if (
      !props?.timerSlice?.user?.displayName &&
      props?.timerSlice?.user?.uid
    )
      return getEmailPrefix(props?.timerSlice?.user?.email);
    else return "Login";
  };
  //console.log("HEADER", props.timerSlice);

  const renderMenuButton = (onClick) => (
    <Button icon="account_circle" onClick={onClick}>
      {GetName()}
    </Button>
  );

  const loginWithGoogle = async () => {
    signInWithGoogle()
      .then((result) => {})
      .catch((error) => {
        //console.log(error);
      });
  };

  return (
    <header className={classes.container}>
      <div className={classes.content}>
        <Logo />
        <ul className={classes.nav}>
          <li>
            <Link to="/report">
              <Button icon="insert_chart_outlined">Report</Button>
            </Link>
          </li>
          <li>
            <Link to="/settings">
              <Button icon="settings">Setting</Button>
            </Link>
          </li>
          <li>
            <Menu menuButton={renderMenuButton}>
              {!props.timerSlice.user.uid && (
                <>
                  {1 !== 1 && (
                    <MenuItem src={GoogleLogo} onClick={loginWithGoogle}>
                      Login with Google
                    </MenuItem>
                  )}
                  <Link to="/login">
                    <MenuItem src={LoginIcon}>Login</MenuItem>
                  </Link>
                  <Link to="/register">
                    <MenuItem src={CreateAccontIcon}>Create Account</MenuItem>
                  </Link>
                </>
              )}

              {props.timerSlice.user.uid && (
                <MenuItem src={LogoutIcon} onClick={logout}>
                  Logout
                </MenuItem>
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
