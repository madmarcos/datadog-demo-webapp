import time

from fastapi import FastAPI
from sqlalchemy import text

from db import engine
from my_logger import my_logger

app = FastAPI()

@app.get("/magic")
async def get_magic_message(python_delay: int = 0, db_delay: int = 0):
    # create an error if the user wants
    if python_delay == 6:
        my_logger.error("User told me to make an error!")
        my_val = 1 / 0

    time.sleep(python_delay)
    # fetch a random message from the db
    # should be a stored proc but acts like a function? weird.
    stmt = text(
            "CALL proc_get_random_message(:input_value, :output_value)"
        ).bindparams(
            input_value=db_delay,
            output_value=""
        )

    my_logger.info("Fetching message from the database.")
    with engine.connect() as connection:
        cursor = connection.execute(stmt)
        message = cursor.first()[0]
        connection.close()

        return {"message": message}