import { useMemo } from "react";
import { classes } from "../../constants/components/exercises";

export default function MultipleChoice({
  exercise,
  setAnswerTracker,
  answerTracker,
  correct,
}) {
  const array = useMemo(() => {
    const answers = [...exercise.multipleWrongs];
    const randomIndex = Math.floor(Math.random() * (answers.length + 1));
    answers.splice(randomIndex, 0, exercise.answerText);
    return answers;
  }, [exercise]);

  const getRightClass = (text) => {
    const isCorrect = correct === text;
    if (answerTracker === text && isCorrect) return classes.correctAnswer;
    if (isCorrect) return classes.correctAnswer;
    if (answerTracker === text) return `${classes.answerBtn}-active`;
    return classes.answerBtn;
  };

  return (
    <>
      <div className={classes.exerciseQuestion}>{exercise.clozeQuestion}</div>
      <div className={classes.multipleAnswers}>
        {array.map((answer, index) => (
          <button
            onClick={() => setAnswerTracker(answer)}
            className={getRightClass(answer)}
            key={`${answer}-${index}`}
          >
            {answer}
          </button>
        ))}
      </div>
    </>
  );
}
