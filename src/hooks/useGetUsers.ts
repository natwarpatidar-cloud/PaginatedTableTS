import { useQuery } from "@tanstack/react-query"
import { getPaginatedUsers } from "../api"
import type { arg } from "../types/args"

export const useGetUsers = ({page, limit}: arg) => {
    const { data: users, isFetching, isError, error, isSuccess } = useQuery({
        queryFn: () => getPaginatedUsers({ page, limit }),
        queryKey: ['Get-Paginated-Users', page, limit],
        staleTime: 1000 * 60 * 60,
    });

    return {
        users,
        isFetching,
        isSuccess,
        isError,
        error
    }
}