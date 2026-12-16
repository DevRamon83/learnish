import { useNavigate } from "react-router-dom";
import { classes } from "../constants/pages/auth";
import fetchLogin from "../api/handlers/fetchLogin";
import finalizeAuth from "../utils/finalizeAuth";
import { useDispatch } from "react-redux";
import { setAuth, setUser } from "../redux/slices/authSlice";
import { useLang } from "../hooks/useLang";
import { i18nAddresses } from "../constants/i18nAddresses";
import { useState } from "react";

export default function LoginAlert({ setClose }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState(null);
  const errorStrings = useLang(i18nAddresses.errors);
  const { strings } = useLang(i18nAddresses.auth);

  const student0 = { username: "student0", password: "Student0!123" };
  const student1 = { username: "student1", password: "Student0!123" };
  const teacher0 = { username: "teacher0", password: "Teacher0!123" };
  const teacher1 = { username: "teacher1", password: "Teacher0!123" };
  const handler = async (data) => {
    dispatch(setAuth("pending"));

    const res = await fetchLogin(data);

    const config = {
      dispatch,
      navigate,
      setAuth,
      setUser,
      strings: errorStrings.strings,
    };

    finalizeAuth(res.response ?? res, config, setError);
  };

  return (
    <div className={classes.alert}>
      <div className={classes.loginAlertContent}>
        {strings.guests.welcome}
        <b className={classes.loginText}>{strings.guests.bold}</b>
        {strings.guests.instead}
        <div className={classes.btnContainer}>
          {" "}
          <button
            className={classes.alertBtn}
            onClick={() => handler(student0)}
          >
            {strings.guests.vtStudent}
          </button>
          <button
            className={classes.alertBtn}
            onClick={() => handler(teacher0)}
          >
            {strings.guests.vtTeacher}
          </button>
          <button
            className={classes.alertBtn}
            onClick={() => handler(student1)}
          >
            {strings.guests.studentTest}
          </button>
          <button
            className={classes.alertBtn}
            onClick={() => handler(teacher1)}
          >
            {strings.guests.teacherTest}
          </button>
        </div>
        <button className={classes.alertBtn} onClick={() => setClose(true)}>
          {strings.guests.close}
        </button>
      </div>
    </div>
  );
}
