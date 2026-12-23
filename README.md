# PetroStation Backend API

## Overview

This repository contains the Node.js, Express and MongoDB backend for PetroStation.

PetroStation is a petrol station application in Bahrain that allows users to explore petrol stations, view available fuel types and services, and submit reviews.

## Related Links

* Backend API: [https://petrostation-backend.onrender.com]
* Frontend Application: [https://petrostation-frontend.netlify.app/]
* Frontend Repository: [https://github.com/jefry03/PetroStation---frontend]

## Technologies Used

* Node.js
* Express
* MongoDB
* Mongoose
* JSON Web Tokens (JWT)
* bcrypt
* dotenv
* Morgan
* Multer

## Features

* User registration and login
* JWT authentication
* Password hashing using bcrypt
* Authentication middleware
* Role-based authorization (User and Admin)
* Petrol station CRUD operations
* Fuel types management
* Services management
* Station reviews and ratings
* Prevent duplicate reviews from the same user for the same station
* Station image uploads
* Search and filtering
* Rate limiting
* Error handling with appropriate status codes

## Project Structure

```text
server/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── uploads/
├── app.js
└── server.js
```

## Folder Responsibilities

| Folder | Purpose |
| :--- | :--- |
| `config` | Database and application configuration |
| `controllers` | Handle HTTP requests and responses |
| `middleware` | Authentication, authorization and rate limiting |
| `models` | Mongoose schemas and models |
| `routes` | Express route definitions |
| `uploads` | Store uploaded station images |
| `app.js` | Express application configuration |
| `server.js` | Database connection and server startup |

## Getting Started

### Prerequisites

#### Install:

* Node.js
* MongoDB locally or a MongoDB Atlas account

### Installation

1. Clone the repository

```bash
git clone BACKEND_REPOSITORY_URL
cd PetroStation
```

2. Install dependencies

```bash
npm install
```

3. Create the environment file

Create `.env` in the root directory:

```env
PORT=3000
MONGODB_URI=your-connection-string
JWT_SECRET=your-secret-key
```

4. Start the development server

```bash
npm run dev
```

The API should be available at:

```text
http://localhost:3000
```

## Database Models

### User

| Field | Type | Rules |
| :--- | :--- | :--- |
| `username` | String | Required, unique |
| `email` | String | Required, unique |
| `password` | String | Required, hashed |
| `role` | String | `user` or `admin` |

### Station

| Field | Type | Description |
| :--- | :--- | :--- |
| `name` | String | Station name |
| `Governorate` | String | Governorate |
| `Street` | String | Street name |
| `area` | String | Area name |
| `block` | Number | Block number |
| `latitude` | Number | Latitude |
| `longitude` | Number | Longitude |
| `openingHours` | String | Opening hours |
| `image` | String | Station image |

### Service

Stores the services available at each petrol station.

### FuelType

Stores the fuel types available at each petrol station.

### Review

| Field | Type | Description |
| :--- | :--- | :--- |
| `rating` | Number | User rating |
| `comment` | String | Review comment |
| `user` | ObjectId | Reference to User |
| `station` | ObjectId | Reference to Station |

### Entity Relationships

<img src="public/css/images/erd.png" width="60%">

## API Base URL

### Local development:

```text
http://localhost:3000
```

### Production:

```text
https://your-deployed-api.com
```

## Endpoints

### Authentication

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/signup` | Public | Register a user |
| `POST` | `/auth/login` | Public | User login |

### Stations

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/station` | Public | Get all stations |
| `GET` | `/station/:id` | Public | Get one station |
| `POST` | `/station` | Admin | Create a station |
| `PATCH` | `/station/:id` | Admin | Update a station |
| `DELETE` | `/station/:id` | Admin | Delete a station |

### Services

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/service/:StationId` | Public | Get station services |
| `POST` | `/service` | Admin | Create a service |
| `DELETE` | `/service/:id` | Admin | Delete a service |

### Fuel Types

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/FuelTypes/:StationId` | Public | Get station fuel types |
| `POST` | `/FuelTypes` | Admin | Create a fuel type |
| `DELETE` | `/FuelTypes/:id` | Admin | Delete a fuel type |

### Reviews

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/review/:StationId` | Public | Get station reviews |
| `POST` | `/review/:StationId` | Authenticated | Create a review |
| `PATCH` | `/review/:id` | Review Owner | Update a review |
| `DELETE` | `/review/:id` | Review Owner | Delete a review |

## Status Codes

| Status | Meaning in this API |
| :--- | :--- |
| `200` | Successful request |
| `201` | Resource created |
| `204` | Successful deletion with no body |
| `400` | Invalid request |
| `401` | Authentication required or invalid |
| `403` | Authenticated but not permitted |
| `404` | Resource not found |
| `409` | Resource conflict |
| `429` | Too many requests |
| `500` | Unexpected server error |

## Testing

Run tests:

```bash
npm test
```

## Future Enhancements

* Vehicle-to-fuel recommendation system
* Improved station maps and location features
* Advanced search and filtering

## author 
jaafar ali ahmed ({jefry03}(https://github.com/jefry03))

## Credits

Developed as part of the General Assembly Bahrain Software Engineering Immersive program.
