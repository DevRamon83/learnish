export default function PhoneticExplain({
  currentLesson,
  lesson,
  lang,
  classes,
}) {
  return (
    <div className={classes.phoneticExplain}>
      <h2>
        {currentLesson.title[lang]}: {lesson}
      </h2>
      <p>{currentLesson.explain[lang]}</p>
      <h3>{currentLesson.howLabel[lang]}</h3>
      <ol>
        {currentLesson.howList[lang].map((what, index) => (
          <li key={`labelKey${index}`}>
            {what}: {currentLesson.howTexts[lang][index]}
          </li>
        ))}
      </ol>
    </div>
  );
}
