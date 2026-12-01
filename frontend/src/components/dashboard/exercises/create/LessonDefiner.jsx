import { useEffect, useState } from "react";
import { useLessonsMap } from "../../../../hooks/useLessonsMap";

export default function LessonDefiner({
  lessons,
  setExercise,
  strings,
  classes,
}) {
  const [level, setLevel] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const lessonMap = lessons.strings;
  const { levels, levelsObj } = useLessonsMap(lessonMap);

  useEffect(() => {
    setExercise((prev) => ({
      ...prev,
      lessonData: {
        lessonIndex: null,
        lessonKey: null,
        lessonLevel: null,
      },
    }));
  }, [level]);

  useEffect(() => {
    if (!selectedKey) return;
    setExercise((prev) => ({
      ...prev,
      lessonData: {
        lessonIndex: lessonMap.get(selectedKey).index,
        lessonKey: selectedKey,
        lessonLevel: level,
      },
    }));
  }, [selectedKey]);

  const btnBase = classes.btnBase;

  return (
    <>
      <h2>{strings.questionLevel}</h2>
      <div className={classes.levelContainer}>
        {[...levels].map((levelKey) => (
          <button
            className={`${btnBase}${level === levelKey ? "-selected" : ""}`}
            onClick={() => setLevel(levelKey)}
            key={`level_${levelKey}`}
          >
            {levelKey}
          </button>
        ))}
      </div>

      {level && levelsObj && (
        <>
          <h2>{strings.defineLesson}</h2>
          <select
            name="selectLesson"
            onChange={(e) => setSelectedKey(e.target.value)}
            defaultValue={""}
          >
            <option value="">{strings.labelSelect}</option>
            {Object.keys(levelsObj[level]).map((key) => (
              <option key={`lessonIndex_${key}`} value={key}>
                {lessonMap.get(key).title}
              </option>
            ))}
          </select>
        </>
      )}
    </>
  );
}
