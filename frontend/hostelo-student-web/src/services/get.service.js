import handel from "./static";

export const getAsset = {
    // Fetch static asset by filename
    fetchAsset: async (filename) => {
        try {
            const response = await handel.get(`/assets/${filename}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};