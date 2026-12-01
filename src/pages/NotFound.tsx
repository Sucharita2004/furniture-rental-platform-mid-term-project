import { useLottie } from "lottie-react";
import notFound from "../services/json/notfound.json"
const NotFound = () => {
  const lottie = useLottie({ src: notFound , autoplay: true, loop: true });
  return (
    <div ref={lottie.setDisplayRef} style={{ height: 400 }} />
  )
}

export default NotFound;
