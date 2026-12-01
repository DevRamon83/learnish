import { useLang } from "../../../hooks/useLang";
import { i18nAddresses } from "../../../constants/i18nAddresses";
import TitleAndCloseBtn from "../../../ui/exercises/TitleAndCloseBtn";
import { classes } from "../../../constants/components/exercises";
import { useEffect, useState } from "react";
import { useLessonsMap } from "../../../hooks/useLessonsMap";
import fetchExercise from "../../../api/handlers/fetchExercises";
import SelectExercises from "../../../ui/exercises/SelectExercises";
import CurrentExercise from "./CurrentExercise";

export default function Grammar({ setPanel, strings }) {
  const [currentLevel, setCurrentLevel] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const [exercises, setExercises] = useState(null);
  const [exerciseKey, setExerciseKey] = useState(null);
  const [currentExercise, setCurrentExercise] = useState(0);

  const lessons = useLang(i18nAddresses.englishLessons);
  const lessonMap = lessons.strings;
  const { levels, levelsObj } = useLessonsMap(lessonMap);

  useEffect(() => {
    setSelectedKey(null);
    if (!selectedKey || selectedKey === "") return;
    if (selectedKey === "all") {
      setExerciseKey(currentLevel);
    } else {
      setExerciseKey(selectedKey);
    }
  }, [selectedKey]);

  const startHandler = async () => {
    const array = await fetchExercise(exerciseKey, lessons.lang);

    if (array.error) {
      // error handler
      return;
    }

    setExercises(array);
  };

  return (
    <div className={classes.container}>
      <TitleAndCloseBtn
        classes={classes}
        closeHandler={() => setPanel("-close")}
        text={strings.grammarExercise}
      />
      {exercises ? (
        <CurrentExercise
          exercise={exercises[currentExercise]}
          setExercises={setExercises}
          setCurrentExercise={setCurrentExercise}
          currentExercise={currentExercise}
          lessonMap={lessonMap}
          length={exercises.length}
          strings={strings}
        />
      ) : (
        <SelectExercises
          setCurrentLevel={setCurrentLevel}
          setSelectedKey={setSelectedKey}
          lessonMap={lessonMap}
          levelsObj={levelsObj}
          currentLevel={currentLevel}
          startHandler={startHandler}
          levels={levels}
          strings={strings}
        />
      )}
    </div>
  );
}
