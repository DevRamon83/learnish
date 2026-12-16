import LoginForm from "../components/forms/LoginForm";
import { i18nAddresses } from "../constants/i18nAddresses";
import { classes } from "../constants/pages/auth";
import { useLang } from "../hooks/useLang";
import { usePing } from "../hooks/usePing";
import WaitingForWakeUp from "../ui/WaitingForWakeUp";

export default function Login() {
  const { strings, lang } = useLang(i18nAddresses.auth);
  const isAwake = usePing();

  return (
    <main className={classes.mainLogin}>
      {isAwake && <LoginForm strings={strings} key={lang} lang={lang} />}
      {isAwake === false && <WaitingForWakeUp />}
    </main>
  );
}
