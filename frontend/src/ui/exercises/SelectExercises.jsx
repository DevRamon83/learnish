import { classes } from "../../constants/components/exercises";

export default function SelectExercises({
  setCurrentLevel,
  setSelectedKey,
  lessonMap,
  levelsObj,
  currentLevel,
  startHandler,
  levels,
  strings,
}) {
  return (
    <>
      <h2>{strings.selectLevel}</h2>
      <div className={classes.levelContainer}>
        {levels.map((btn) => (
          <button
            className={`${classes.levelBtn}${currentLevel === btn ? "-active" : ""}`}
            key={btn}
            onClick={() => setCurrentLevel(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
      {currentLevel && levelsObj && (
        <>
          <select
            name="selectLesson"
            onChange={(e) => setSelectedKey(e.target.value)}
            defaultValue={""}
          >
            <option value="">{strings.labelSelect}</option>
            <option value="all"> tutte </option>
            {Object.keys(levelsObj[currentLevel]).map((key) => (
              <option key={`lessonIndex_${key}`} value={key}>
                {lessonMap.get(key).title}
              </option>
            ))}
          </select>

          <button className={classes.start} onClick={startHandler}>
            start
          </button>
        </>
      )}
    </>
  );
}
