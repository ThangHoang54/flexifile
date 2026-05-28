import { httpHelper } from '../../../core/utils/httpHelper';

/**
 * Validates whether a target media container houses an interactive audio channel stream.
 * Tier 3 Infrastructure operation.
 */
export const checkAudioStream = async (file) => {
    const formData = new FormData();
    formData.append("input_file", file);
    try {
        const data = await httpHelper.post("/convert/check-audio", formData, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        return data?.has_audio ?? false;
    } catch (err) {
        return false;
    }
};

/**
 * Updated to match the new backend architecture API.md
 * Route: /convert/{category}
 * Payload: input_file (File), target_format (String)
 */
export const processConversion = async (file, category, targetFormat) => {
    const formData = new FormData();
    formData.append("input_file", file);
    formData.append("target_format", targetFormat); // e.g., "pdf", "bmp"
    
    // The backend now returns JSON, not a Blob, so we remove responseType: "blob"
    return await httpHelper.post(`/convert/${category}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
    });
};