export const ERROR_MESSAGES = {
    badRequest: {
        fileJson: "Error: The selected file is not a valid JSON.",
        fileFavicon: "Error: The uploaded file is not an image.",
    },
    notFound: {
        template: "Error: That template does not exist on the server.",
    },
    payloadTooLarge: {
        size: "Error: The file is too large. Maximum allowed size is 1MB.",
    },
    serverError: {
        read: "Error reading the file. Please try again.",
        readImage: "Error uploading the image. Please try again.",
    },
} as const;

export const SUCCESS_MESSAGES = {
    faviconUpdated: "New favicon updated successfully.",
    faviconDeleted: "Favicon deleted successfully.",
} as const;
