import { useState, useEffect } from "react";
import { 
    differenceInDays, 
    differenceInHours, 
    differenceInMinutes, 
    differenceInSeconds 
} from "date-fns";

export default function Clock({nextReset, updateReset})
{
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);
    }, []);

    const formatTimeDifference = (d1, d2) => {
        if(d1-d2 <= 0) {
            updateReset();
            d1 = newD1;
        }
        const days = differenceInDays(d1, d2).toString();
        const hours = (differenceInHours(d1, d2) % 24).toString();
        const minutes = ((differenceInMinutes(d1, d2)  + (differenceInSeconds(d1, d2) > 0 ? 1 : 0)) % 60).toString();
        const seconds = (differenceInSeconds(d1,d2) % 60).toString();

        return (
            <>
            { days.padStart(2,"0") }D : { hours.padStart(2,"0") }H : { minutes.padStart(2,"0") }M 
            </>
        );

    }

    return (
        <>
            <p>Time until next reset: {formatTimeDifference(nextReset, time)}</p>
        </>
    );
}