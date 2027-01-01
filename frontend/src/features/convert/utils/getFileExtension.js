export const getFileExtension = (filename) => {
    if (typeof filename !== 'string') {
        return '';
    }

    const lastDotIndex = filename.lastIndexOf('.');
    if (lastDotIndex <= 0) {
        // No dot found
        return '';
    }

    // Use substring to avoid issues with multiple dots
    const extension = filename.substring(lastDotIndex + 1).toLowerCase();

    if (extension === 'gz' || extension === 'bz2' || extension === 'xz') {
        // Check if the part *before* this extension is .tar
        const secondLastDotIndex = filename.lastIndexOf('.', lastDotIndex - 1);
        if (secondLastDotIndex !== -1) {
            const middlePart = filename.substring(secondLastDotIndex + 1, lastDotIndex);
            if (middlePart.toLowerCase() === 'tar') {
                return `tar.${extension}`;
            }
        }
    }

    const EXTENSION_ALIASES = {
        jpeg: 'jpg',
        tif: 'tiff',
        htm: 'html',
    };

    return EXTENSION_ALIASES[extension] || extension;
};