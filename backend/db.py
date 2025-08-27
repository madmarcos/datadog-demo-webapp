from config import DATABASE_URI
from sqlalchemy import create_engine

engine = create_engine(DATABASE_URI)
