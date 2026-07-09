import React, {useState, useEffect} from 'react';
import TimerSettings from '../TimerSettings/TimerSettings';

export default function Timer(props) {

    const {workTime, shortBreak, longBreak} = props;
    const [time, setTime] = useState(props.workTime);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime((time) => time - 1);         
        }, 1000);

        return () => {
            clearInterval(intervalId);
        }
    }, []);

    function formatTime() {
        let minutes = Math.floor(time / 60);
        let seconds = Math.floor(time % 60);

        return `${zeroPadding(minutes)} : ${zeroPadding(seconds)}`;
    }

    function zeroPadding(number) {
        return (number < 10 ? "0" : "") + number;
    }

    return (
        <>  
            <div className="timer-container">
                <div className="timer">
                    <span>{formatTime()}</span>
                </div>
            </div>
        </>
    );
}