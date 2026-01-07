import { onSetActiveEvent } from "@/store";
import { useDispatch, useSelector } from "react-redux";

export const useCalendarStore = () => {

    const dispath = useDispatch();

    const { events, activeEvent } = useSelector(state => state.calendar);

    const setActiveEvent = (calendarEvent) => {
        dispath(onSetActiveEvent(calendarEvent));
    }

    return {
        //* Properties
        events,
        activeEvent,

        //* Methods
        setActiveEvent
    };
}
