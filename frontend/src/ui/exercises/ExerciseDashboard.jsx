import { classes } from "../../constants/components/exercises";

export default function ExerciseDashboard({
  setExercises,
  checkHandler,
  nextHandler,
  correctCounter,
  currentExercise,
  strings,
}) {
  return (
    <>
      <div className={classes.counter}>
        <div className={classes.counterLabel}>{strings.question}</div>{" "}
        <div className={classes.counterValue}>{currentExercise + 1}</div>
      </div>
      <div className={classes.counter}>
        <div className={classes.counterLabel}>{strings.correctAnswers}</div>
        <div className={classes.counterValue}>{correctCounter}</div>
      </div>
      <button onClick={checkHandler}>{strings.check}</button>
      <button onClick={nextHandler}>next</button>
      <button onClick={() => setExercises(null)}>reset</button>
    </>
  );
}
