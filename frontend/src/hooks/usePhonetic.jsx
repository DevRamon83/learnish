import { useEffect, useState } from "react";
import fetchWords from "../api/handlers/fetchWords";
import { useLang } from "./useLang";
import { i18nAddresses } from "../constants/i18nAddresses";

const usePhonetic = (targetLang, setLesson, lessonKeys, lessons) => {
  const [words, setWords] = useState(null);
  const [error, setError] = useState("");
  const [currentWord, setCurrentWord] = useState(0);
  const errorStrings = useLang(i18nAddresses.errors);

  const wordList = lessonKeys.flatMap((key) => lessons[key].words);
  const yourWord = wordList[currentWord];

  const nextWord = (close) => {
    if (currentWord < wordList.length - 1 && !close) {
      setCurrentWord((prev) => prev + 1);
    } else {
      setCurrentWord(0);
      setLesson(null);
    }
  };

  useEffect(() => {
    if (!targetLang || words) return;
    const controller = new AbortController();

    const fetchData = async () => {
      const res = await fetchWords(targetLang, controller.signal);
      if (res.aborted) return;

      if (res.error) {
        setError(errorStrings.strings.generic);
      } else {
        setWords(res);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [targetLang]);

  return { words, error, currentWord, nextWord, yourWord, wordList };
};

export default usePhonetic;
