export class HttpError extends Error {
    constructor(status, message, payload) {
        super(message);
        this.status = status;
        this.payload = payload;
    }
}
export function errorHandler(err, _req, res, _next) {
    if (err instanceof HttpError) {
        return res.status(err.status).json({ message: err.message, ...err.payload });
    }
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
}
