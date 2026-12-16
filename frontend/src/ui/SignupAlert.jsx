import { useNavigate } from "react-router-dom";
import { classes } from "../constants/pages/auth";
import { useLang } from "../hooks/useLang";
import { i18nAddresses } from "../constants/i18nAddresses";

export default function SignupAlert({ setClose }) {
  const navigate = useNavigate();
  const { strings } = useLang(i18nAddresses.auth);

  return (
    <div className={classes.alert}>
      <p>
        {strings.guests.introSignup} <br />
        <b className={classes.loginText}>{strings.guests.verifySignup}</b>
        <br />
        {strings.guests.access}
        <br />
        <button className={classes.alertBtn} onClick={() => navigate("/login")}>
          {strings.guests.goToLogin}
        </button>
        <button className={classes.alertBtn} onClick={() => setClose(true)}>
          {strings.guests.close}
        </button>
      </p>
    </div>
  );
}
