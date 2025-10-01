import { useContext } from "react";
import { MessageContext } from "../context/MessageContext";

const AnotherOne = () => {
  const { message, setMessage } = useContext(MessageContext);

  const handleChangeText = () => {
    setMessage("Hello");
  };

  return (
    <div>
      <h1>message from Another one: {message}</h1>
      <button onClick={handleChangeText}>Change text to hello</button>
    </div>
  );
};

export default AnotherOne;
