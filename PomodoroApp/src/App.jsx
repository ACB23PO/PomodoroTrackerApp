import Button from "./Button/Button.jsx";
import Timer from "./Timer/Timer.jsx";
import Header from "./Header/Header.jsx";

export default function App() {
  return (
    <>
      <div>
        <Header /> 
      </div>

      <div>
          <Button buttonText="Start" clickFuncName="startTimer" />
          <Button buttonText="Stop" clickFuncName="stopTimer" />
          <Button buttonText="Resume" clickFuncName="resumeTimer" />
      </div>

      <div>
          <Timer />
      </div>
      
    </>
  )
}
