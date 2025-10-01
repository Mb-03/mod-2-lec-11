import AnotherOne from "./components/AnotherOne"
import Message from "./components/Message"
import { MessageProvider } from "./context/MessageContext"

const App = () => {
  return (
    <div>
      <MessageProvider>
        <AnotherOne />
        <Message />
      </MessageProvider>
    </div>
  );
}

export default App