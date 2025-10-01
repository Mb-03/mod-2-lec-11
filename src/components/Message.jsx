import { useContext } from "react";
import { MessageContext } from "../context/MessageContext";

const Message = () => {
  const { message, setMessage } = useContext(MessageContext);

  console.log(message);

  return (
    <div>
      <h1>Message from Message {message}</h1>
    </div>
  );
};

export default Message;
