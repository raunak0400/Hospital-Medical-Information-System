import os
import secrets

from dotenv import load_dotenv

load_dotenv()

# Database Configuration
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
DB_NAME = os.getenv("DB_NAME", "healthcare_db")

# Flask Configuration (read first: it decides how strict the JWT secret handling is)
FLASK_ENV = os.getenv("FLASK_ENV", "development")
DEBUG = os.getenv("DEBUG", "True").lower() == "true"

# JWT Configuration
# The signing secret must never have a default that lives in the source code: anyone who can
# read the repository could forge login tokens. Set JWT_SECRET_KEY in the environment (.env).
JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")
if not JWT_SECRET_KEY:
    if FLASK_ENV == "production":
        raise RuntimeError("JWT_SECRET_KEY must be set in production.")
    # Development only: a random per-process secret (logins are reset on every restart).
    JWT_SECRET_KEY = secrets.token_urlsafe(32)
JWT_ACCESS_TOKEN_EXPIRES = int(os.getenv("JWT_ACCESS_TOKEN_EXPIRES", "3600"))  # 1 hour

# Security Configuration
BCRYPT_LOG_ROUNDS = int(os.getenv("BCRYPT_LOG_ROUNDS", "12"))

# Rate Limiting
RATELIMIT_DEFAULT = os.getenv("RATELIMIT_DEFAULT", "200 per day;50 per hour")
