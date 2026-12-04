import useSWR from "swr";
import { fetcher } from "../libs/fetcher";
import { Notification } from "../libs/selects";

export const useNotifications = () => {
    const { data, error, isLoading, mutate } = useSWR<Notification []>("/api/notifications", fetcher);

    return {data, error, isLoading, mutate };
}