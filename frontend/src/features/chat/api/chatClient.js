import { httpHelper } from '../../../core/utils/httpHelper';

export const chatClient = {
    streamChat: async (messages, onChunkReceived) => {
        let processedLength = 0;

        // httpHelper passes our config object directly to the underlying Axios instance
        await httpHelper.post('/chat', { messages }, {
            onDownloadProgress: (progressEvent) => {
                // XHR accumulates the full stream string in memory over time.
                const currentText = progressEvent.event?.target?.responseText;
                
                if (currentText) {
                    const newText = currentText.substring(processedLength);
                    processedLength = currentText.length;
                    onChunkReceived(newText);
                }
            }
        });
    }
};