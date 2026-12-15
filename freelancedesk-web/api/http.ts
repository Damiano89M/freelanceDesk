import axios from "axios";
import camelcaseKeys from "camelcase-keys";
import snakecaseKeys from "snakecase-keys";

export const http = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000",
    headers: {Accept: "application/json"},
    withCredentials: true,
    withXSRFToken: true,
});

// Richieste: camelCase -> snake_case
http.interceptors.request.use((config) => {
    if (config.data && !(config.data instanceof FormData)) {
        config.data = snakecaseKeys(config.data, { deep: true });
    }
    if (config.params) {
        config.params = snakecaseKeys(config.params, { deep: true });
    }
    return config;
});


// Risposte: snake_case -> camelCase
http.interceptors.response.use((response) => {
    const { responseType } = response.config;
    if (responseType && responseType !== "json") {
        return response; // blob, arraybuffer, text, stream...
    }
    if (response.data && typeof response.data === "object") {
        response.data = camelcaseKeys(response.data, { deep: true });
    }
    return response;
});
