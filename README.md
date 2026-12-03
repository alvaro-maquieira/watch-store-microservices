# Watch Store — Microservices Architecture (MEAN Stack)

> **Historical Archive Note:** This repository contains the original source code developed during the second semester of the 2023–2024 academic year. It is preserved exactly as submitted on the original deadline, without subsequent modifications, serving as a historical archive to document my technical progress and foundational programming work.

A full-stack web application for managing and purchasing watches, built with the **MEAN Stack** (MongoDB, Express, Angular, and Node.js) using an independent **microservices architecture**. Developed as a practical project for the **Telematics Services Architecture (AST)** course in the Bachelor's Degree in Telecommunication Technologies Engineering at the **University of Vigo** (School of Telecommunication Engineering).

---

## Technical Design & Architecture

The system is structured into **three independent microservices**, each with its own Express REST API backend and Angular 17 Single Page Application (SPA) frontend, communicating directly over dedicated ports without an API Gateway or containerization.

| Microservice | Backend (Express API) | Frontend (Angular SPA) | Required Role |
| :--- | :--- | :--- | :--- |
| **Items Management** (`gestion_articulos`) | `http://localhost:8000/relojes` | `http://localhost:8001` | `Administrador` |
| **Purchases Management** (`gestion_compras`) | `http://localhost:8002/compras` | `http://localhost:8003` | `Cliente` |
| **Users Management** (`gestion_usuarios`) | `http://localhost:8004/usuarios` | `http://localhost:8005` | Public / `Administrador` |

### Key Architectural Decisions
* **Stateless Per-Request Role Verification:** There is no persistent login or session management. Every protected action prompts the user for their User ID and validates their role in real time by querying the Users microservice (`GET /usuarios/:id`).
* **Independent Service Deployment:** Each microservice can be started independently. If the Users microservice is offline, the Items and Purchases services gracefully fall back to operating autonomously.
* **Server-Side Filtering:** All catalog, purchase, and user searches (by internal MongoDB ID or any attribute) are performed via query parameters on the backend APIs rather than client-side filtering.
* **Local MongoDB Persistence:** All three backends connect to a local MongoDB instance (`mongodb://localhost:27017/proyecto`) through a shared database module (`server/conectarBD/conectarBD.js`), organized into three collections: `relojes`, `compras`, and `usuarios`.

---

## Microservice Features

### 1. Items Management (`gestion_articulos`)
* **Watch CRUD Operations:** Create, read, update, and delete watches with brand (`Marca`), model (`Modelo`), mechanism (`Cuarzo`, `Automatico`, `Mecanico`, `Solar`), water resistance (`Resistencia_al_agua`), description (`Descripcion`), stock quantity (`Cantidad`), and price (`Precio`).
* **Catalog Search:** Query the full catalog or filter watches on the server by internal ID or any watch attribute.

### 2. Purchases Management (`gestion_compras`)
* **Catalog Browsing:** Browse and filter available watches directly from the Purchases SPA.
* **Individual Purchases (No Shopping Cart):** Purchase a specific watch by specifying quantity, buyer name, and shipping address, automatically updating the watch's stock. If the requested quantity exceeds available stock, the purchase is recorded with `Existencias: false` (otherwise `true`).
* **Order Management:** List and filter purchases made by a specific customer, edit buyer name and shipping address, and cancel/delete purchases with automatic stock restoration.

### 3. Users Management (`gestion_usuarios`)
* **Registration & Deletion:** Register new users with either `Administrador` or `Cliente` roles (displaying the generated MongoDB ID with a copy-to-clipboard button) and delete users by ID.
* **User Administration:** Administrators can list all users, filter by ID or role, and update any user's role.
* **Internal Role Lookup:** Exposes `GET /usuarios/:id` for inter-service role authorization.

---

## Tech Stack

* **Frontend:** Angular 17 (Standalone Components, Reactive Forms), Bootstrap 5, `ngx-toastr`, Font Awesome 6.
* **Backend:** Node.js, Express 4, Mongoose 8, CORS.
* **Database:** MongoDB (local instance).

---

## Project Structure

```text
.
├── client/
│   ├── gestion_articulos/   # Angular SPA for watch catalog management (port 8001)
│   ├── gestion_compras/     # Angular SPA for watch browsing & purchases (port 8003)
│   └── gestion_usuarios/    # Angular SPA for user & role management (port 8005)
├── server/
│   ├── conectarBD/          # Shared Mongoose connection module
│   ├── gestion_articulos/   # Express REST API for watches (port 8000)
│   ├── gestion_compras/     # Express REST API for purchases (port 8002)
│   └── gestion_usuarios/    # Express REST API for users (port 8004)
├── .gitignore
└── README.md
```

---

## API Endpoints

### Items Service (`http://localhost:8000/relojes`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/relojes` | List or filter watches (`?Caracteristica=...&Busqueda=...`) |
| `GET` | `/relojes/:id` | Retrieve a single watch by ID |
| `POST` | `/relojes` | Create a new watch |
| `PUT` | `/relojes/:id` | Update an existing watch |
| `DELETE` | `/relojes/:id` | Delete a watch |

### Purchases Service (`http://localhost:8002/compras`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/compras/relojes` | List or filter watches from the purchases service |
| `GET` | `/compras/relojes/:id` | Retrieve a single watch by ID |
| `PUT` | `/compras/relojes/:id` | Update watch stock |
| `GET` | `/compras` | List or filter purchases (`?Caracteristica=...&Busqueda=...`) |
| `GET` | `/compras/:id` | Retrieve a single purchase by ID |
| `POST` | `/compras` | Create a new purchase |
| `PUT` | `/compras/:id` | Update buyer name and shipping address |
| `DELETE` | `/compras/:id` | Delete a purchase |

### Users Service (`http://localhost:8004/usuarios`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/usuarios` | List or filter users by `ID` or `Rol` |
| `GET` | `/usuarios/:id` | Return the role of a specific user |
| `POST` | `/usuarios` | Register a new user |
| `PUT` | `/usuarios/:id` | Modify a user's role |
| `DELETE` | `/usuarios/:id` | Delete a user |

---

## Installation & Execution

### Prerequisites
* **Node.js** (v18+ recommended) and **npm**
* **Angular CLI** (`npm install -g @angular/cli`)
* **MongoDB** installed and running locally on port `27017`

### 1. Install Dependencies

Install dependencies in each backend microservice:
```bash
cd server/gestion_articulos && npm install
cd ../gestion_compras && npm install
cd ../gestion_usuarios && npm install
```

Install dependencies in each frontend application:
```bash
cd client/gestion_articulos && npm install
cd ../gestion_compras && npm install
cd ../gestion_usuarios && npm install
```

### 2. Start Backend Microservices

Open a separate terminal for each service you wish to run:
```bash
node server/gestion_articulos/gestion_articulos.js   # Port 8000
node server/gestion_compras/gestion_compras.js       # Port 8002
node server/gestion_usuarios/gestion_usuarios.js     # Port 8004
```

### 3. Start Frontend Applications

Open a separate terminal for each Angular SPA:
```bash
cd client/gestion_articulos && ng serve   # http://localhost:8001
cd client/gestion_compras && ng serve     # http://localhost:8003
cd client/gestion_usuarios && ng serve    # http://localhost:8005
```

### 4. First-Time Usage
1. Open `http://localhost:8005` and create one `Administrador` user and one `Cliente` user, saving their generated IDs.
2. Open `http://localhost:8001` and use the `Administrador` ID to add watches to the database.
3. Open `http://localhost:8003` and use the `Cliente` ID to browse watches and place purchases.