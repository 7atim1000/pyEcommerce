/*bypass تجاوز
Stage(1)
py manage.py runserver
-------------

1-dependencies what I need in design :-   
pip3 install django djangorestframework psycopg2-bainary python-dotenv
instead of use : 
py -m pip install django djangorestframework psycopg2-binary python-dotenv 
Because Launch prob

python-dotenv   : python environment to create environment file
psycopg2-bainary: this dependenc for PostgreSql

**
2- create backend inside server directory : 
django-admin startproject backend .
py -m django startproject backend .
3- create store directory: 
python manage.py startapp store
py manage.py startapp store

4- install a frontend Vite react 

5 Update server>backend>settings.py> 

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    // Add
    'rest_framework',
    'store',
]

DATABASE CONFIGURSATIONS
----------------
6- Check postgreSql version by write in terminal : 
psql --version
- Open Postgres and Create a new DB:-
**Py_Ecommerce>psql -U postgres  (postgres this is user name)
-Enter your PostgreSQL password when prompted (the one you set during installation). admin@123

-Once connected (you'll see postgres=# prompt), run:
**postgres=# CREATE DATABASE ecommerce_db;
Result CREATE DATABASE

Step 3: Verify Creation
**postgres=# sql
**postgres=# \l
Result Display all databases created table 

Step 4: Exit psql
sql
\q
**postgres=# sql
**postgres=# \q

7- Create .env file and write db Configuration

8- settings.py> 
import os
from dotenv import load_dotenv
load_dotenv()

& REPLACE Db Configration :-
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}
    BY

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv('DB_NAME'),
        'USER': os.getenv('DB_USER'),
        'PASSWORD': os.getenv('DB_PASSWORD'),
        'HOST': os.getenv('DB_HOST'),
        'PORT': os.getenv('DB_PORT'),
    }
}


9- Open server OR backend terminal and write : 
py manage.py migrate

py manage.py migrate applies database migrations - it creates database tables based on your Django models.

10- Create a super user in server terminal 
py manage.py createsuperuser

Username (leave blank to use 'hatim'): admin
Email address: admin@gmail.com 
Password : admin@123
The password is too similar to the username.
Bypass password validation and create user anyway? [y/N]:  Y

Superuser created successfully.
A superuser is an administrator account with full control over your Django application. Think of it as the "master admin" or "root user" of your e-commerce site.

11- 
Run an application by wite in server terminal : 
py manage.py runserver

Result : 
http://127.0.0.1:8000/
 What's Working
Component	Status	Evidence
Django Project	✅ Working	runserver started without errors
PostgreSQL Database	✅ Connected	Migrations ran successfully
Superuser Account	✅ Created	Can access admin panel
Environment Variables	✅ Configured	.env file with database credentials

12- Test Api :-
Open server>backend>urls.py

- Connect my app with include :
from django.urls import path, include
- add in urlpatterns:- path('api/', include('store.urls')),
urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('store.urls')),
]

include() is a Django function that lets you pull in other URL configurations from different apps. It helps you keep your URL structure organized and modular.


13- in store folder app create a new file : urls.py and fill it 
14- in store also open view.py and fill it 

15- install cors to communicate server by client :-

pip install django-cors-headers
BEACUSE PYTHON keyword NOT WORKING
py -m pip install django-cors-headers

16- Open server>backend>settings.py  to add CorsMiddleware in middleware :-
'corsheaders.middleware.CorsMiddleware',    and scrolldown and add :-
CORS_ALLOW_ALL_ORIGINS = True 
OR 
CORS_ALLOW_ALL_ORIGINS = [
    "http://localhost:5173",
]

Stage(2)
-------------
py manage.py runserver

1- Open server>store>models.py
from django.db import models
and add:
from django.contrib.auth.models import User
Creates new models : Category, Product, Order, OrderItem, UserProfile

after insert all models in server terminal write :
py manage.py makemigrations
py manage.py migrate 
After makemigrations, you must run migrate to actually create the tables in your database.

Whenever you add, modify, or delete anything in your models.py file, you need to run both commands again:

bash
py manage.py makemigrations
py manage.py migrate


2- Open store>admin.py
after write admin methods run the server by write 
py manage.py runserver

3- Use django admin to add sample data  BY this URL : 
http://127.0.0.1:8000/admin/

4- Create DRF serializers for Products and Categories
create a new file called serializers.py inside store directory
-----------------------------------------------------
What are Serializers in Django REST Framework?
Serializers are a core component of Django REST Framework (DRF) that convert complex data types (like Django models or querysets) into JSON, XML, or other content types that can be easily sent over the internet. They also handle the reverse process: converting incoming JSON data back into Python objects that your application can use.

You only need serializers if you're building an API (REST API) to expose تكشف your data to frontend applications (React, Vue, mobile apps, etc.).
When You NEED Serializers
✅ Create serializers when:
Building a REST API (frontend will consume تستهلك data)
Creating a mobile app backend (iOS/Android apps)
Building a separate frontend (React, Vue, Angular, Next.js)
Allowing third-party integrations (other services accessing your data)
Creating public API endpoints (for other developers)
-- After prepare serializers open store>view.py 
When You DON'T Need Serializers
❌ Skip serializers when:
Traditional Django website (server-rendered templates)
No separate frontend (just Django templates with HTML/CSS/JS)
Admin-only site (only Django admin panel)
Internal tool (no external API needed)

after create serializers prepare urls.py for your models 
5- Expose /api/products & /api/categories  ENDPOINTS 
and generate end urls endpoint in views.py
CHECK the APIs on server: http://127.0.0.1:8000/api/categories/ & /products


6- In react frontend install Tailwindcss
- npm install tailwindcss @tailwindcss/vite
- open vite.config.js and :
   import tailwindcss from '@tailwindcss/vite'
   plugins: [react(), tailwindcss()],
- open index.css and clear it and ADD 
   @import "tailwindcss" ;


Stage(2)
-------------
FRONTEND create pages , components and react route navigation 
Backend 
** IMAGES settings
-py -m pip install pillow
That is libarary to support IMAGES Uploads and go to server>settings.py file
and AFTER :
CORS_ALLOW_ALL_ORIGINS = [
    "http://localhost:5173",
]
    WRITE
MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')

after that go to backend>urls.py
after urlpatterns SET :
  if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
after that must import settings AND static
    from django.conf import settings
    from django.conf.urls.static import static

  





*/