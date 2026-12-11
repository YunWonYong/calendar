import { useCallback, useMemo } from "react";

import Loading from "@/components/loading/Loading";

import useGlobalOverlay from "../overlay/useGlobalOverlay";

const useGlobalLoading = () => {
    const { updateGlobalOverlay, closeGlobalOverlay } = useGlobalOverlay();
    const createLoading = useCallback(() => {
        updateGlobalOverlay(
            () => <Loading />,
        );
    }, [updateGlobalOverlay]);

    const destroyLoading = useCallback(() => {
        closeGlobalOverlay();
    }, [closeGlobalOverlay]);

    const value = useMemo(() => {
        return {
            createLoading, 
            destroyLoading
        };
    }, [createLoading, destroyLoading]);

    return value;
};

export default useGlobalLoading;