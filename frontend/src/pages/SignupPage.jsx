import { useState } from "react";
import SignupForm from "../components/forms/SignupForm";
import { i18nAddresses } from "../constants/i18nAddresses";
import { classes } from "../constants/pages/auth";
import { useLang } from "../hooks/useLang";
import { usePing } from "../hooks/usePing";
import WaitingForWakeUp from "../ui/WaitingForWakeUp";
import SignupAlert from "../ui/SignupAlert";

export default function SignupPage() {
  const { strings, lang } = useLang(i18nAddresses.auth);
  const [close, setClose] = useState(false);
  const isAwake = usePing();

  return (
    <main className={classes.mainSignup}>
      {!close && isAwake && <SignupAlert setClose={setClose} />}
      {isAwake && <SignupForm key={lang} strings={strings} lang={lang} />}
      {isAwake === false && <WaitingForWakeUp />}
    </main>
  );
}
