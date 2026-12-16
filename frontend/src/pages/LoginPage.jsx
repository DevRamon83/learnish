import { useState } from "react";
import LoginForm from "../components/forms/LoginForm";
import { i18nAddresses } from "../constants/i18nAddresses";
import { classes } from "../constants/pages/auth";
import { useLang } from "../hooks/useLang";
import { usePing } from "../hooks/usePing";
import LoginAlert from "../ui/LoginAlert";
import WaitingForWakeUp from "../ui/WaitingForWakeUp";

export default function Login() {
  const [close, setClose] = useState(false);

  const { strings, lang } = useLang(i18nAddresses.auth);
  const isAwake = usePing();

  return (
    <main className={classes.mainLogin}>
      {!close && isAwake && <LoginAlert setClose={setClose} />}

      {isAwake && <LoginForm strings={strings} key={lang} lang={lang} />}
      {isAwake === false && <WaitingForWakeUp />}
    </main>
  );
}
