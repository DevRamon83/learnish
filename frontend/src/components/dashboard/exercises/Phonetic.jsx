import { useSelector } from "react-redux";
import { classes } from "../../../constants/components/exercises";
import bundle from "shared";
import TitleAndCloseBtn from "../../../ui/exercises/TitleAndCloseBtn";
import { useState } from "react";
import { useLang } from "../../../hooks/useLang";
import { i18nAddresses } from "../../../constants/i18nAddresses";
import PhoneticExplain from "../../../ui/exercises/PhoneticExplain";
import PhoneticMenu from "../../../ui/exercises/PhoneticMenu";
import PhoneticContent from "../../../ui/exercises/PhoneticContent";
import usePhonetic from "../../../hooks/usePhonetic";
const { phonetic } = bundle;

export default function Phonetic({ setPanel, strings }) {
  const { user } = useSelector((state) => state.auth);
  const { lang } = useLang(i18nAddresses.exercises);
  const [sounds, setSounds] = useState(strings.vowels);
  const [lesson, setLesson] = useState(null);
  let targetLang;
  if (user.targetLang === "en" || user.targetLang === "us") {
    targetLang = "english";
  } else {
    targetLang = user.targetLang;
  }

  const lessons = phonetic[targetLang];

  const lessonKeys = Object.keys(lessons);

  const { words, error, currentWord, nextWord, yourWord, wordList } =
    usePhonetic(targetLang, setLesson, lessonKeys, lessons);

  const wordObject = words?.filter((w) => {
    return w.word === yourWord;
  });

  const vowels = Object.values(lessons).filter(
    (lesson) => lesson.type === "vowel",
  );
  const consonants = Object.values(lessons).filter(
    (lesson) => lesson.type === "consonant",
  );

  const soundsList = sounds === strings.vowels ? vowels : consonants;
  const currentLesson = lessons[lesson];

  return (
    <>
      <div className={classes.container}>
        <TitleAndCloseBtn
          classes={classes}
          closeHandler={() => setPanel("-close")}
          text={strings.phoneticExercise}
        />
        {error && <h3>{error}</h3>}
        {!currentLesson && !error && (
          <PhoneticMenu
            setSounds={setSounds}
            soundsList={soundsList}
            lesson={lesson}
            setLesson={setLesson}
            sounds={sounds}
            strings={strings}
            classes={classes}
          />
        )}
        {currentLesson && (
          <>
            <PhoneticExplain
              currentLesson={currentLesson}
              lesson={lesson}
              lang={lang}
              classes={classes}
            />
            <div className={classes.phoneticCard}>
              <img
                className={classes.phoneticImg}
                src={`/phonetic/images/${lesson}.jpg`}
              />
              <PhoneticContent
                yourWord={yourWord}
                wordObject={wordObject}
                nextWord={nextWord}
                currentWord={currentWord}
                wordList={wordList}
                targetLang={user.targetLang}
                lang={lang}
                classes={classes}
              />
            </div>
          </>
        )}
      </div>
    </>
  );
}
