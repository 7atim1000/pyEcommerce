/*
1- install dependencies and libraries :
py -m pip install django djangorestframework psycopg2-binary python-dotenv django-cors-headers pillow djangorestframework-simplejwt

1- django-cors-headers > Adds CORS (Cross-Origin Resource Sharing) headers to Django responses, allowing your backend to accept requests from a frontend running on a different domain/port (e.g., React on port 3000 communicating with Django on port 8000)
2- pillow              > Python images processing library
3- python-dotenv       > Environment variable manager
4- psycopg2-binary     > PostgreSQL database adapter lets Django communicate with your PostgreSQL database (instead of default SQLite
5- djangorestframework > Adds API functionality, converts Django models into JSON, handles API authentication, permissions, and creates REST endpoints
6- django              > The web framework itself — handles routing, ORM, admin panel, templates, and core web application logic

2- Create a new Django project  backend inside server directory : 
django-admin startproject backend .
py -m django startproject backend .

3- Creates a new Django app named store inside your project.
py manage.py startapp store

4- Update server>backend>settings.py>  AND add:
INSTALLED_APPS = [
...
// Add
    'rest_framework',
    'store',
]

5- Database Configurations :
----------------------
*(1)* Check PostgreSql version 
psql --version
*(2)* Open Postgres and Create a new DB
psql -U postgres
Enter your PostgreSQL password
there db connected
*(3)* Once connected (you'll see postgres=# prompt)
Create new db:
postgres=# CREATE DATABASE ecommerce_db;
Result CREATE DATABASE

*(4)* Verify Creation
postgres=# sql
postgres=# \l
Result Display all databases created table
*(5)* Exit psql
postgres=# sql
postgres=# \q

Finally create .env file : AND
(1)
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=admin@123
DB_HOST=localhost
DB_PORT=5432
(2)
>backend>settings.py> and update DATABASES[] AFTER: 
import os
from dotenv import load_dotenv
load_dotenv()
(3)
py manage.py migrate   In server terminal  To creates database tables based on your Django models


*/