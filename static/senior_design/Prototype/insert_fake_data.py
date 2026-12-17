from pathlib import Path
from faker import Faker
import random
from tqdm import tqdm

from constants import *
from db_connection import CURSOR, CONN


def insert_fake_data():
    """Fills the db with fake data"""
    print("Creating the db schema")

    # creates the scheme
    file = open(Path("./schema.sql"), "r")
    create_tables = file.read()
    file.close()
    
    CURSOR.executescript(create_tables)
    CONN.commit()



    fake = Faker()

    CURSOR.execute("BEGIN") # start a transaction to speed up inserts

    for index in tqdm(range(AMOUNT_OF_PHYSICIANS)):

        # gethering fake data for the db
        full_name: str = fake.name()
        degree: str = random.choice(FAKE_DEGREES)
        gender: str = random.choice(FAKE_GENDER)
        address: str = fake.address().replace('\n', ', ')

        CURSOR.execute("""
            INSERT INTO physician (full_name, degree, gender, address)
            VALUES (?, ?, ?, ?)
        """, (full_name, degree, gender, address))


        # get the id for the next two foriegn keys
        physician_id: int = CURSOR.lastrowid


        # physicians can speak multiple languages
        languages: set[str] = set(["English"])
        while random.random() < MULTIPLE_LANGUAGE_CHANCE:
            languages.add(random.choice(FAKE_LANGUAGES))


        for language in languages:
                CURSOR.execute("""
                    INSERT INTO language (physician_id, language)
                    VALUES (?, ?)
                """, (physician_id, language))


        # physicians can have multiple specialties
        specialties: set[str] = set([random.choice(FAKE_SPECIALTIES)])
        while random.random() < MULTIPLE_SPECIALTY_CHANCE:
            specialties.add(random.choice(FAKE_SPECIALTIES))


        for specialty in specialties:
                CURSOR.execute("""
                    INSERT INTO specialty (physician_id, specialty)
                    VALUES (?, ?)
                """, (physician_id, specialty))
        

        #print(f"Full Name: {full_name}, Degree: {degree}, Gender: {gender}, Address: {address}, Languages: {languages}, Specialties: {specialties}")


    CONN.commit()
    CURSOR.close()
    print("Finished imputing data into the database!")


if __name__ == "__main__":
     insert_fake_data()