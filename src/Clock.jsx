import React, { useState, useEffect } from "react";
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from "date-fns";

export default function Clock()
{
    const [time, setTime] = useState(new Date());
    const [nextReset, setNextReset] = useState(new Date());

    useEffect(() => {
        setNextReset(getNextReset());

        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);
    }, []);

    const getNextReset = () => 
    {
        let currentTime = new Date();
        let result = new Date();
        let daysUntilReset = currentTime.getDay() == 6 ? 6 : 5 - (currentTime.getDay() % 5);
        result.setDate(result.getDate() + daysUntilReset);
        result.setHours(12, 0, 0, 0);
        // if the date is currently friday and the week has reset, get next friday
        if(currentTime.getDay() == 5 && result < currentTime)
        {
            result.setDate(result.getDate() + 7);
        }
        return result;
    }

    const getTimeLeft = (time) => {
        if(time > nextReset) setNextReset(getNextReset());

        return new Date(nextReset - time);
    }

    const formatTime = () => {
        const days = differenceInDays(nextReset, time);
        const hours = differenceInHours(nextReset, time) % 24;
        const minutes = (differenceInMinutes(nextReset, time) % 60) + (differenceInSeconds % 60 == 0 ? 0 : 1);

        return (
            <div>{ days } D : { hours } H : { minutes } M</div>
        );

    }

    // If the week has reset, be sure to update nextReset

    return (
        <>
            <p>Current Time: {time.toString()}</p>
            <p>Next Reset: {nextReset.toString()}</p>
            {formatTime()}
        </>
    );
}