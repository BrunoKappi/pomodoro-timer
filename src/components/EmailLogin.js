import React, { useState } from "react";
import Modal from "./Modal";
import Input from "./Input";
import classes from "./EmailLogin.module.css";
import Button from "./Button";
import { logiWithEmailAndPassword } from "../firebase/auth";
import { Link } from "react-router-dom";

export default function EmailLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [Erro, setErro] = useState("");

  const handleLogin = () => {
    if (email && password) {
      logiWithEmailAndPassword(email.toLocaleLowerCase(), password)
        .then(() => {})
        .catch((error) => {
          setErro("email ou Senha incorretos");
          setTimeout(() => {
            setErro("");
          }, 3000);
        });
    }
  };

  return (
    <Modal className={classes.modal}>
      <div className={classes.container}>
        <h2 className={classes.title}>Please Input Your Email and Password</h2>
        {Erro && (
          <h3 className={classes.error}>
            The password or the email you entered are incorrect
          </h3>
        )}
        <div className={classes.input}>
          <Input
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className={classes.input}>
          <Input
            placeholder="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <Link to="/register">
          <h5 className={classes.link}>Create Account</h5>
        </Link>

        <div className={classes.button}>
          <Button icon="login" onClick={handleLogin}>
            Login
          </Button>
        </div>
      </div>
    </Modal>
  );
}
