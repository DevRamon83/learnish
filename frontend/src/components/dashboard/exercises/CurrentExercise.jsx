import { useState } from "react";
import { classes } from "../../../constants/components/exercises";
import MultipleChoice from "../../../ui/exercises/MultipleChoice";
import FreeText from "../../../ui/exercises/FreeText";
import ExerciseDashboard from "../../../ui/exercises/ExerciseDashboard";

export default function currentExercise({
  exercise,
  setExercises,
  setCurrentExercise,
  currentExercise,
  lessonMap,
  length,
  strings,
}) {
  const [answerTracker, setAnswerTracker] = useState("");
  const [correctCounter, setCorrectCounter] = useState(0);
  const [correct, setCorrect] = useState("");
  const [finish, setFinish] = useState(false);
  const title = finish ? "" : lessonMap.get(exercise.lessonKey).title;

  const multipleChoiceCase = () => {
    setCorrect(exercise.answerText);
    if (answerTracker === exercise.answerText) {
      setCorrectCounter((prev) => prev + 1);
    } else {
      setAnswerTracker(exercise.answerText);
    }
  };

  const freeTextCase = () => {
    if (answerTracker === exercise.answerText) {
      setCorrectCounter((prev) => prev + 1);
      setCorrect(true);
    } else {
      setAnswerTracker(exercise.answerText);
      setCorrect(false);
    }
  };

  const checkHandler = () => {
    if (correct !== "") return;

    if (exercise.type === "multipleChoice") {
      multipleChoiceCase();
    } else {
      freeTextCase();
    }
  };

  const nextHandler = () => {
    setAnswerTracker("");
    setCorrect("");

    if (currentExercise + 1 === length) return setFinish(true);
    setCurrentExercise((prev) => prev + 1);
  };

  return (
    <div className={classes.exerciseContainer}>
      {exercise.type === "multipleChoice" ? (
        <MultipleChoice
          exercise={exercise}
          setAnswerTracker={setAnswerTracker}
          answerTracker={answerTracker}
          correct={correct}
        />
      ) : (
        <FreeText
          exercise={exercise}
          setAnswerTracker={setAnswerTracker}
          answerTracker={answerTracker}
          correct={correct}
        />
      )}
      {!finish && <div className={classes.lessonTitle}>{title}</div>}
      <div className={classes.btnsContainer}>
        {finish ? (
          <>
            <h4>{strings.finish}</h4>
            <button onClick={() => setExercises(null)}>ok</button>
          </>
        ) : (
          <ExerciseDashboard
            setExercises={setExercises}
            checkHandler={checkHandler}
            nextHandler={nextHandler}
            correctCounter={correctCounter}
            currentExercise={currentExercise}
            strings={strings}
          />
        )}
      </div>
    </div>
  );
}
