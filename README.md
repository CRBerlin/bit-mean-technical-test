# 🚀 Sistema Administrativo de Empleados y Departamentos

Aplicación fullstack para la gestión de usuarios, empleados y departamentos. Permite realizar operaciones CRUD completas, autenticación mediante JWT y visualización de empleados asociados a cada departamento. Incluye navegación entre vistas, relación entre entidades y estructura modular tanto en frontend como en backend.

Desarrollado con arquitectura separada (frontend + backend) usando Angular, Node.js, Express y MongoDB.

## 🧰 Tecnologías

- Frontend: Angular
- Backend: Node.js + Express
- Base de datos: MongoDB (Mongoose)
- Autenticación: JWT

## ⚙️ Instalación

Clonar el repositorio:

```bash
git clone <url-del-repo>
cd <nombre-del-proyecto>
```

Instalar y ejecutar backend:

```bash

cd backend
npm install
npm run dev

```

Instalar y ejecutar frontend:

```bash
cd frontend
npm install
ng serve

```

Primero se debe crear un usuario y luego autenticarse con el.

```postman

POST /users
POST /auth/login
{
  "token": "JWT_TOKEN"
}
Authorization: Bearer TOKEN
```

## Endpoints

### Auth

POST /auth/login → Inicio de sesión

### Users

POST /users → Crear usuario (sin autenticación)
GET /users → Listar usuarios
GET /users/:id → Obtener usuario
PUT /users/:id → Actualizar usuario
DELETE /users/:id → Eliminar usuario

### Employees

POST /employees → Crear empleado
GET /employees → Listar empleados
GET /employees/:employeeCode → Obtener empleado
PUT /employees/:employeeCode → Actualizar empleado
DELETE /employees/:employeeCode → Eliminar empleado

### Departments

POST /departments → Crear departamento
GET /departments → Listar departamentos
GET /departments/:departmentCode → Obtener departamento
PUT /departments/:departmentCode → Actualizar departamento
DELETE /departments/:departmentCode → Eliminar departamento

### Relación entre departamentos y empleados

GET /departments/:departmentCode/employees → Obtiene un departamento junto con sus empleados

## 🧪 Pruebas

Se puede probar la API con Postman siguiendo estos pasos:

- Crear usuario
- Iniciar sesión para obtener el token
- Agregar el token en los headers
- Consumir los endpoints protegidos

## 👨‍💻 Autor

Desarrollado por Carlos Roberto
