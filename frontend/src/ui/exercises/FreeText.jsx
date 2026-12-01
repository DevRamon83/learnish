import { Fragment } from "react";
import { classes } from "../../constants/components/exercises";

export default function FreeText({
  exercise,
  answerTracker,
  setAnswerTracker,
  correct,
}) {
  const cloze = exercise.clozeQuestion.split("____");

  const getRightClass = () => {
    if (correct === "") return classes.input;
    if (correct) return classes.inputCorrect;
    return classes.inputWrong;
  };

  return (
    <>
      <div className={classes.exerciseQuestion}>
        {cloze.map((part, index) => (
          <Fragment key={`fragment-${index}`}>
            <span>{part}</span>
            {index < cloze.length - 1 && (
              <input
                className={getRightClass()}
                type="text"
                value={answerTracker}
                onChange={(e) => setAnswerTracker(e.target.value)}
              />
            )}
          </Fragment>
        ))}
      </div>
    </>
  );
}
