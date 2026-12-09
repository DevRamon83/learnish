import AudioBtn from "./AudioBtn";

export default function PhoneticContent({
  yourWord,
  wordObject,
  nextWord,
  currentWord,
  wordList,
  targetLang,
  lang,
  classes,
}) {
  return (
    <div className={classes.phoneticContent}>
      <AudioBtn
        content={yourWord}
        playWhat="words"
        yourWord={yourWord}
        transcription={wordObject[0].phonetics[targetLang]}
        classes={classes}
      />

      {lang !== "english" && (
        <div className={classes.translate}>
          <img src="/translate.svg" />
          {wordObject[0].translations[lang].word}
        </div>
      )}

      <AudioBtn
        content={wordObject[0].phrase}
        playWhat="phrases"
        yourWord={yourWord}
        classes={classes}
      />

      {lang !== "english" && (
        <div className={classes.translate}>
          <img src="/translate.svg" />
          {wordObject[0].translations[lang].phrase}
        </div>
      )}

      <div className={classes.controls}>
        <button className={classes.closeLesson} onClick={() => nextWord(true)}>
          <img src="/close.svg" />
        </button>

        <button className={classes.next} onClick={() => nextWord(false)}>
          <span className={classes.phoneticCounter}>
            {currentWord + 1}/{wordList.length}
          </span>
          <img src="/next.svg" />
        </button>
      </div>
    </div>
  );
}
