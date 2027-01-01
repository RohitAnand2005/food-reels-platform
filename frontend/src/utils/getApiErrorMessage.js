const getApiErrorMessage = (error, fallbackMessage = "Something went wrong. Please try again.") => {
    if (error.response?.data?.message) {
        return error.response.data.message;
    }

    if (error.code === "ERR_NETWORK") {
        return "Unable to connect to the server. Please check your internet connection.";
    }

    if (error.code === "ECONNABORTED") {
        return "The request took too long. Please try again.";
    }

    return fallbackMessage;
};

export default getApiErrorMessage;