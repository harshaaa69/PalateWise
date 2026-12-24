from sqlalchemy import text
from app.db.session import engine

with engine.connect() as connection:
    result = connection.execute(
        text("SELECT current_database(), current_user, version()")
    ).one()

    print("Database connection successful")
    print(f"Database: {result[0]}")
    print(f"User: {result[1]}")
    print(f"Version: {result[2]}")