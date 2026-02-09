from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):

    GROQ_API_KEY: str
    GROQ_MODEL: str = "llama-3.3-70b-versatile"
    HUGGINGFACE_API_KEY: str 
    HUGGINGFACE_API_URL: str  

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()