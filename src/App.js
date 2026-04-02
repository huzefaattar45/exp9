import "./App.css";
import ClockHeading from "./components/ClockHeading";
import ClockSlogan from "./components/ClockSlogan";
import CurrentTime from "./components/CurrentTime";

function App() {
  return (
    <div className="container">
      <ClockHeading />
      <ClockSlogan />
      <CurrentTime />
    </div>
  );
}

export default App;