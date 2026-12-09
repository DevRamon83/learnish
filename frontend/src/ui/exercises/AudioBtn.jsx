export default function AudioBtn({
  content,
  playWhat,
  yourWord,
  transcription,
  classes,
}) {
  const handlePlay = () => {
    const audio = new Audio(`/phonetic/${playWhat}/${yourWord}.mp3`);

    audio.play();
  };

  return (
    <button className={classes.audioPill} onClick={handlePlay}>
      <img src="/listen.svg" />
      {content}
      {transcription && <span className={classes.ipa}>{transcription}</span>}
    </button>
  );
}
