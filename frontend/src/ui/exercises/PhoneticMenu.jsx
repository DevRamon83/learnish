export default function PhoneticMenu({
  setSounds,
  sounds,
  soundsList,
  lesson,
  setLesson,
  strings,
  classes,
}) {
  const { phoneticMenu, phoneticBtn, soundBtn } = classes;
  return (
    <>
      <div className={phoneticMenu}>
        <button
          className={`${phoneticBtn}${sounds === strings.vowels ? "-active" : ""}`}
          onClick={() => setSounds(strings.vowels)}
        >
          {strings.vowels}
        </button>
        <button
          className={`${phoneticBtn}${sounds === strings.consonants ? "-active" : ""}`}
          onClick={() => setSounds(strings.consonants)}
        >
          {strings.consonants}
        </button>
      </div>

      {Object.values(soundsList).map((phoneme) => (
        <button
          className={`${soundBtn}${phoneme.name === lesson ? "-active" : ""}`}
          key={phoneme.sound}
          onClick={() => setLesson(phoneme.name)}
        >
          {phoneme.name}
        </button>
      ))}
    </>
  );
}
