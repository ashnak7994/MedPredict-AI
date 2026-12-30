# MedPredict AI

## AI-Powered Medical Image and Report Analysis System

### Project Description

MedPredict AI is an academic software prototype designed to manage medical documents, extract information from medical reports using OCR, and explore AI-based analysis of supported medical images.

### Main Objectives

- Upload medical reports and supported images.
- Extract text from scanned medical reports using OCR.
- Process and organize extracted information.
- Experiment with pretrained medical image analysis models.
- Compare compatible historical report values.
- Display results through a user-friendly dashboard.

### Technologies

**Currently Implemented**
- Python
- Django
- Django REST Framework
- SQLite
- React.js
- Vite
- Axios
- HTML
- CSS

**Planned Technologies**
- PostgreSQL
- OpenCV
- Tesseract OCR
- Machine Learning

### Project Modules

1. User Authentication
2. Medical Document Management
3. OCR Processing
4. Medical Image Analysis
5. Historical Report Comparison
6. Dashboard

### Project Status

#### Completed

- **Week 1:** Project planning, requirement analysis, architecture design and environment setup.
- **Week 2:** Django project setup, application creation, basic views and HTML templates.
- **Week 3:** Database model creation, migrations, Django admin configuration and Medical Report CRUD operations.
- **Week 4:** Django REST Framework integration, REST API development, medical report file uploads, media storage and basic file validation.
- **Week 5:** React frontend development, dashboard creation, Axios integration, Django API connectivity, medical report upload, file viewing, deletion and responsive UI design.

#### Current Implementation

**Backend**
- Django backend successfully configured.
- MedicalReport database model created.
- SQLite database configured for local development.
- Medical reports can be created, viewed, updated and deleted.
- Django admin interface configured for report management.
- REST API developed using Django REST Framework.
- API supports CRUD operations for medical reports.
- PDF and image file uploads supported (PDF, JPG, JPEG and PNG).
- Basic file extension and 10 MB size validation implemented.
- Uploaded files are stored in the backend media directory.
- Associated uploaded files are deleted when their report is deleted through the API.

**Frontend**
- React dashboard developed using Vite.
- Axios configured for backend API communication.
- React frontend successfully connected to Django REST API.
- Medical report records fetched and displayed dynamically.
- Dashboard displays the total number of reports.
- Medical report upload form implemented.
- Uploaded medical reports can be opened from the dashboard.
- Delete functionality implemented with confirmation.
- Success and error messages implemented for upload and deletion.
- Responsive layout implemented for desktop, tablet and mobile screens.

**API Endpoint:**

`http://127.0.0.1:8000/api/medical-reports/`

### Upcoming Development

- **Week 6:** OCR processing using Tesseract.
- **Week 7:** Pretrained medical image model exploration and integration.
- **Week 8:** Testing, integration, documentation and final demonstration.

*Note: Upcoming modules are planned and have not yet been implemented.*

### GitHub Repository

https://github.com/ashnak7994/MedPredict-AI

### Disclaimer

This project is an academic prototype developed for educational purposes. It is not clinically validated and does not provide medical diagnoses or treatment recommendations. It must not be used for real patient-care decisions.