from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Gravity Real Estate API"
    MONGO_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "gravity_db"
    CORS_ORIGINS: str = "http://localhost:5173"
    SECRET_KEY: str = "supersecretkey_please_change"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    GOOGLE_CLIENT_ID: str = ""
    GOOGLE_CLIENT_SECRET: str = ""
    EMAIL_USER: str = ""
    EMAIL_PASS: str = ""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
