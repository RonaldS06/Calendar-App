import { onCloseDateModal, onOpenDateModal } from "@/store";
import { useDispatch, useSelector } from "react-redux"

export const useUiStore = () => {

    const dispath = useDispatch();

    const { isDateModalOpen } = useSelector(state => state.ui);

    const openDateModal = () => {
        dispath(onOpenDateModal());
    }

    const closeDateModal = () => {
        dispath(onCloseDateModal());
    }

    const toggleDatemodal = () => {
        (isDateModalOpen) ? closeDateModal() : openDateModal();
    }

    return {
        //* properties
        isDateModalOpen,

        //* methods
        openDateModal,
        closeDateModal,
        toggleDatemodal
    }

}
