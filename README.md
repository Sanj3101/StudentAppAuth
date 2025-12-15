# Student Management Application

A simple Student Management system built using **ASP.NET Core Web API** and **Angular** with **JWT-based authentication**.

## Assignment Screenshots
[View Assignment Screenshots](./Assignment6_Screenshots.pdf)

## How to Run

### Backend
1. Open `StudentApi`
2. Update the connection string in `appsettings.json`
3. Run the API

### Frontend
1. Open `StudentClient`
2. Run `npm install`
3. Update url in StudentClient\src\app\services\student-service.ts as :
```private apiUrl = 'http://localhost:PORT/api/students';```
4. Run `ng serve`
5. Open `http://localhost:4200`


## Project Structure

```
StudentApp2/
│
├── backend/                      # ASP.NET Core Web API
│   ├── StudentApi/
│   │   ├── Controllers/
│   │   │   ├── AuthController.cs
│   │   │   └── StudentsController.cs
│   │   │
│   │   ├── Data/
│   │   │   ├── StudentsDbContext.cs
│   │   │
│   │   ├── Models/
│   │   │   ├── Student.cs
│   │   │   └── ApplicationUser.cs
│   │   │
│   │   ├── DTOs/
│   │   │   ├── LoginDto.cs
│   │   │   └── RegisterDto.cs
│   │   │
│   │   ├── Migrations/
│   │   │
│   │   ├── Program.cs
│   │   ├── appsettings.json
│   │   └── StudentApi.csproj
│   │
│   └── StudentApi.sln
│
├── frontend/                     # Angular application
│   ├── StudentClient/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── components/
│   │   │   │   │   ├── login/
│   │   │   │   │   ├── register/
│   │   │   │   │   └── students/
│   │   │   │   │
│   │   │   │   ├── services/
│   │   │   │   │   └── student.service.ts
│   │   │   │   │
│   │   │   │   ├── guards/
│   │   │   │   │   └── auth.guard.ts
│   │   │   │   │
│   │   │   │   ├── models/
│   │   │   │   │   └── student.model.ts
│   │   │   │   │
│   │   │   │   ├── app.routes.ts
│   │   │   │   └── app.component.ts
│   │   │   │
│   │   │   ├── assets/
│   │   │   ├── styles.css
│   │   │   └── main.ts
│   │   │
│   │   ├── angular.json
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── README.md
│
├── Assignment6_Screenshots.pdf
├── README.md
└── .gitignore

```


