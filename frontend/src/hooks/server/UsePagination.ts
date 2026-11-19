import { useCallback, useState } from "react";

import { isNullOrUndefined } from "@/lib/validation/validation";

type PaginationState = {
    page: number;
    limit: number;
    hasNext: boolean;
};

type UsePaginationOptions = {
    initialLimit?: number;
    maxLimit?: number;
};

const usePagination = ({initialLimit = 20, maxLimit = 100, }: UsePaginationOptions = {}) => {
    const [state, setState] = useState<PaginationState>({
        page: 0,
        limit: initialLimit,
        hasNext: false,
    });

    const nextPage = useCallback(() => {
        setState((old) => {
            if (!old.hasNext) {
                return old;
            }

            return {
                ...old,
                page: old.page + 1,
            };
        });
    }, []);

    const resetPage = useCallback(() => {
        setState((old) => ({
            ...old,
            page: 0,
            hasNext: false,
        }));
    }, []);

    const changeLimit = useCallback((limit: number) => {
        if (
            isNullOrUndefined(limit) ||
            limit < 1 ||
            limit > maxLimit
        ) {
            return false;
        }

        setState((old) => ({
            ...old,
            page: 0,
            limit,
            hasNext: false,
        }));

        return true;
    }, [maxLimit]);

    const updateHasNext = useCallback((hasNext: boolean) => {
        setState((old) => ({
            ...old,
            hasNext,
        }));
    }, []);

    return {
        page: state.page,
        limit: state.limit,
        hasNext: state.hasNext,
        handlers: {
            nextPage,
            resetPage,
            changeLimit,
            updateHasNext,
        },
    };
};

export default usePagination;