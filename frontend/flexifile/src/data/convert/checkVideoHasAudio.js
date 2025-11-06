import api from '../../../api';

export const checkIfVideoHasAudio = async (file) => {
    const formData = new FormData();
    formData.append("input_file", file);

    try {
        const res = await api.post("/convert/check-audio", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data.has_audio;
    } catch (err) {
        console.error("Audio check failed:", err);
        return false;
    }
};