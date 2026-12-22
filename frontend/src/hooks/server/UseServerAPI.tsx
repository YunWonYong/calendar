import { useCallback, useRef, useState } from "react";

import { consoleLogger } from "@/analytics/logger/console";
import { ERROR_MOTION_TYPE, isErrorCodeData } from "@/domains/server/useServerAPIType";
import { getAbortController } from "@/lib/fetch";
import { isNullOrUndefined } from "@/lib/validation/validation";

import useGlobalAlertDialog from "../dialog/alert/UseGlobalAlertDialog";
import useGlobalModalDialog from "../dialog/modal/UseGlobalModalDialog";
import useGlobalLoading from "../global/loading/UseGlobalLoading";

import type { ServerApiResult, UseServerApiParamType } from "@/domains/server/useServerAPIType";

const useServerApi = <R, > (params: UseServerApiParamType<R>) => {
    const [isFetch, setIsFetch] = useState<boolean>(false);
    const fetchRef = useRef<boolean>(false);
    const { createLoading, destroyLoading } = useGlobalLoading();
    const { openModal } = useGlobalModalDialog();
    const { openAlert } = useGlobalAlertDialog();
    const call = useCallback<() => Promise<ServerApiResult<R>>>(async () => {
        if (fetchRef.current === true) {
            return {
                isSuccess: false,
                isDuplicated: true,
                isError: false,
                isDialogOpen: false,
                data: null,
            };
        }

        fetchRef.current = true;
        let isLoading = false;

        const timeoutMs = params.timeoutMs ?? 30_000;

        let isDialogOpen = false;

        let timeoutId: ReturnType<typeof setTimeout> | undefined = undefined;

        try {
            setIsFetch(true);

            if (params.loadingOption && params.loadingOption.isLoading) {
                isLoading = true;
                createLoading();
            }

            if (params.loadingOption && params.loadingOption.delayMs) {
                isLoading = true;
                const { delayMs } = params.loadingOption;
                await (new Promise(resolve => { setTimeout(() => { resolve(""); }, delayMs) }));
            }

            const { api, errorMotionType } = params;
            const { timeoutId: tid, signal } = getAbortController(timeoutMs);
            timeoutId = tid;

            const data = await api({ signal });

            if (isErrorCodeData(data)) {
                if (errorMotionType === ERROR_MOTION_TYPE.MODAL) {
                    openModal(params.Content, data, params.options);
                    isDialogOpen = true;
                }


                if (errorMotionType === ERROR_MOTION_TYPE.ALERT) {
                    consoleLogger.debug("useServerAPI Alert params: ", params.params);
                    openAlert(params.Content, data, params.params);
                    isDialogOpen = true;
                }

                return {
                    isSuccess: false,
                    isDuplicated: false,
                    isError: true,
                    isDialogOpen,
                    data,
                };
            }

            return {
                isSuccess: true,
                isError: false,
                isDialogOpen,
                data,
            };
        } finally {
            setIsFetch(() => false);
            fetchRef.current = false;

            if (isLoading && !isDialogOpen) {
                destroyLoading();
            }

            if (!isNullOrUndefined(timeoutId)) {
                clearTimeout(timeoutId);
            }
        }
    }, [params, createLoading, destroyLoading, openModal, openAlert]);
    return {
        isFetch,
        call
    };
};

export default useServerApi;