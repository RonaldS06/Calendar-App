import { onAddNewEvent, onDeleteEvent, onSetActiveEvent, onUpdateEvent } from "@/store";
import { useDispatch, useSelector } from "react-redux";

export const useCalendarStore = () => {

    const dispath = useDispatch();

    const { events, activeEvent } = useSelector(state => state.calendar);

    const setActiveEvent = (calendarEvent) => {
        dispath(onSetActiveEvent(calendarEvent));
    }

    const startSavingEvent = async (calendarEvent) => {
        //TODO: Llegar al backend

        //Todo bien!
        if (calendarEvent._id) {
            //Actualizando
            dispath(onUpdateEvent({ ...calendarEvent }));
        } else {
            //Creando
            dispath(onAddNewEvent({
                ...calendarEvent,
                _id: new Date().getTime(),
            }));
        }
    }

    const startDeletingEvent = () => {
        //Todo: Llegar al backend

        //Todo bien!
        dispath(onDeleteEvent());
    }

    return {
        //* Properties
        events,
        activeEvent,
        hasEventSelected: !!activeEvent,

        //* Methods
        startDeletingEvent,
        setActiveEvent,
        startSavingEvent,
    };
}
