import { httpHelper } from '../../../core/utils/httpHelper';

export const fetchTotalConversions = async () => {
    try {
        const data = await httpHelper.get("/stats");
        return data?.total_conversions ?? 0;
    } catch (err) {
        console.error("Failed to fetch stats:", err);
        return 0; // Graceful fallback value
    }
};