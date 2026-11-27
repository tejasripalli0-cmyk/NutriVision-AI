"""Application errors with user-friendly messages (no stack traces leak out)."""
from fastapi import Request
from fastapi.responses import JSONResponse


class AppError(Exception):
    def __init__(self, status_code: int, code: str, message: str):
        super().__init__(message)
        self.status_code = status_code
        self.code = code
        self.message = message


class ModelUnavailableError(AppError):
    def __init__(self, detail: str = ""):
        super().__init__(503, "model_unavailable",
                         "The food recognition model is not available right now. "
                         "Please check the backend logs." + (f" ({detail})" if detail else ""))


async def app_error_handler(_: Request, exc: AppError) -> JSONResponse:
    return JSONResponse(status_code=exc.status_code,
                        content={"error": {"code": exc.code, "message": exc.message}})
