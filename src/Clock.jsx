import { useState, useEffect } from "react";
import { 
    differenceInDays, 
    differenceInHours, 
    differenceInMinutes, 
    differenceInSeconds 
} from "date-fns";

export default function Clock({propagateNextReset})
{
    const [time, setTime] = useState(new Date());
    const [nextReset, setNextReset] = useState(new Date());

    useEffect(() => {
        setNextReset(getNextReset());

        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);
    }, []);

    useEffect(() => {
        propagateNextReset(nextReset);
    }, [nextReset])

    const getNextReset = () => 
    {
        let currentTime = new Date();
        let daysUntilReset = currentTime.getDay() == 6 ? 6 : 5 - (currentTime.getDay() % 5);
        let result = new Date(Date.UTC(
            currentTime.getUTCFullYear(),
            currentTime.getUTCMonth(),
            currentTime.getDate() + daysUntilReset,
            17, 0, 0, 0
        ));
        // if the date is currently friday and the week has reset, get next friday
        if(currentTime.getDay() == 5 && result <= currentTime)
        {
            result.setDate(result.getDate() + 7);
        }
        return result;
    }

    const formatTimeDifference = (d1, d2) => {
        if(d1-d2 <= 0) {
            let newD1 = getNextReset();
            setNextReset(newD1);
            d1 = newD1;
        }
        const days = differenceInDays(d1, d2).toString();
        const hours = (differenceInHours(d1, d2) % 24).toString();
        const minutes = ((differenceInMinutes(d1, d2) % 60) + (differenceInSeconds(d1, d2) > 0 ? 1 : 0)).toString();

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