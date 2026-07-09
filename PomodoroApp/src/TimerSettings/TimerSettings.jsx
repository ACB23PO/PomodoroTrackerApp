import React, {useState} from 'react';
import Timer from '../Timer/Timer';

export default function TimerSettings() {

    const [workTime, setWorkTime] = useState(1500);
    const [shortBreak, setShortBreak] = useState(300);
    const [longBreak, setLongBreak] = useState(900);

    return (
        <>
            <Timer workTime={workTime} shortBreak={shortBreak} longBreak={longBreak}/>

            <div className="settings-container">
                <form>
                    <label for="work-time">Set work time:</label>
                    <input type="text" id="work-time" name="work-time" defaultValue="25:00"></input>

                    <label for="short-break">Set short break time:</label>
                    <input type="text" id="short-break" name="short-break" defaultValue="5:00"></input>

                    <label for="long-break">Set long break time:</label>
                    <input type="text" id="long-break" name="long-break" defaultValue="15:00"></input>
                </form>
            </div>    
        </> 
    );
}