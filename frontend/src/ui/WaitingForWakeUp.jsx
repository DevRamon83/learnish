import { i18nAddresses } from "../constants/i18nAddresses";
import { useLang } from "../hooks/useLang";
import Spinner from "./Spinner";

export default function WaitingForWakeUp() {
  const { strings } = useLang(i18nAddresses.errors);
  return (
    <>
      <h3>{strings.ping}</h3>
      <Spinner />
    </>
  );
}
