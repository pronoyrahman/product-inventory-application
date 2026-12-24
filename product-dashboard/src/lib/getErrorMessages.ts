import axios from "axios"

export function getErrorMessages(error: unknown): string[] {
    if (axios.isAxiosError(error) && error.response) {
        const message = error.response.data.message

        return Array.isArray(message) ? message : [message]
    }

    return ["Could not connect to the server. Please check that the backend is running."]
}
