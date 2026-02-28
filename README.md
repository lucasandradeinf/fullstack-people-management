# People Management System Full Stack Application

Full Stack web application developed as a technical assessment.  
The system allows registering, listing, and managing people with data validation and persistence.

## Demonstration Videos

User Perspective (Application Demo)  
https://youtu.be/FaTHiN_PrlY

Technical Explanation (Architecture & Code)  
https://youtu.be/wTb2vAIjn0s

---

## Overview

This application implements a complete CRUD (Create, Read, Update, Delete) system for managing people records, including:

- Data validation
- RESTful API
- Persistent storage
- Calculation of ideal weight
- Responsive interface
- Client-server architecture

---

## Architecture

The project follows a typical Full Stack architecture:

Frontend (Angular)
HTTP REST
Backend (Django REST API)
PostgreSQL Database

---

## Technologies Used

### Backend
- Python 3
- Django
- Django REST Framework
- PostgreSQL
- django-cors-headers

### Frontend
- Angular (Standalone Components)
- TypeScript
- Reactive Forms
- HttpClient
- HTML5 / CSS3

### Database
- PostgreSQL

---

## Features

- Create, read and delete people records  
- Field validation (required fields, CPF validation)  
- Ideal weight calculation based on height and gender  
- RESTful API communication  
- Persistent storage  
- Error handling and user feedback  

---

## How to Run the Application

### Prerequisites

- Python 3.x
- Node.js (LTS recommended)
- npm or yarn
- PostgreSQL

---

## Backend Setup (Django)

1. Navigate to backend folder:

cd backend


2. Create and activate virtual environment:

python -m venv venv
venv\Scripts\activate (Windows)

3. Install dependencies:

pip install -r requirements.txt

4. Configure PostgreSQL database in `settings.py`

5. Apply migrations:

python manage.py makemigrations
python manage.py migrate

6. Run the server:

python manage.py runserver

Backend will be available at:

http://127.0.0.1:8000/

---

## Frontend Setup (Angular)

1. Navigate to frontend folder:

cd frontend

2. Install dependencies:

npm install

3. Start development server:

ng serve

Frontend will be available at:

http://localhost:4200/

---

## API Endpoints

Base URL: http://127.0.0.1:8000/pessoas/


| Method | Endpoint | Description |
|--------|----------|------------|
| GET | /pessoas/ | List all people |
| POST | /pessoas/ | Create a person |
| GET | /pessoas/{id}/ | Get person by ID |
| PUT | /pessoas/{id}/ | Update person |
| DELETE | /pessoas/{id}/ | Delete person |
| GET | /pessoas/{id}/peso-ideal/ | Calculate ideal weight |

---

## Data Validation

The application includes validation rules such as:

- Required fields
- Minimum values for height and weight
- CPF format validation
- Input consistency checks

---

## Ideal Weight Calculation

The backend provides an endpoint to calculate ideal weight based on:

- Gender
- Height

---

## Possible Improvements

- Update functionality on frontend
- Pagination
- Authentication (JWT)
- Unit tests
- Docker support
- Production deployment

---

## Author

Lucas Andrade  
Brazil  

---

## License

This project was developed for technical evaluation purposes.
