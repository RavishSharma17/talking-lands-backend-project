# 🗺️ Talking Lands Backend

A Node.js + Express.js + MongoDB backend for storing, updating, and querying **spatial data** (Points & Polygons).  
Supports geospatial operations like **nearby search**, **points inside polygons**, **polygons containing a point**, and more.  
Uses MongoDB’s **2dsphere indexes** and **GeoJSON** format.

---

## 🚀 Features

- Create / update / delete **Points** (GeoJSON `Point`)
- Create / update / delete **Polygons** (GeoJSON `Polygon`)
- Query:
  - Points near a location (`$geoNear`)
  - Points within a polygon (`$geoWithin`)
  - Polygons containing a point (`$geoIntersects`)
  - Polygons intersecting another polygon
  - Polygons within a bounding box
- Input validation with **Celebrate/Joi**
- Centralized error handling
- Pagination & filtering
- Health check endpoint (`/health`)

---

## 📂 Project Structure

```
talking-lands-backend-project/
├─ .env
├─ .gitignore
├─ package.json
├─ README.md
└─ src/
   ├─ server.js
   ├─ app.js
   ├─ config/db.js
   ├─ middleware/
   │  ├─ error.js
   │  └─ notFound.js
   ├─ models/
   │  ├─ PointFeature.js
   │  └─ PolygonFeature.js
   ├─ validators/
   │  ├─ pointSchemas.js
   │  └─ polygonSchemas.js
   ├─ controllers/
   │  ├─ pointController.js
   │  └─ polygonController.js
   └─ routes/
      ├─ points.js
      ├─ polygons.js
      └─ index.js
```

---

## 🛠️ Setup & Run

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd talking-lands-backend-project
npm install
```

### 2. Configure Environment
Create a `.env` file, refer env.example file:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/talkingLands
NODE_ENV=development
```

### 3. Start Server
```bash
npm run dev   # with nodemon
# or
npm start     # normal start
```

Server will run at:
```
http://localhost:4000
```

Check health:
```
GET /health
→ { "status": "ok" }
```

---

## 📌 Example API Usage

Import the attached postman collection present to verify API functionality.

### Create a Point
```http
POST /api/points
Content-Type: application/json

{
  "name": "Sample Cafe",
  "properties": { "category": "cafe" },
  "location": { "type": "Point", "coordinates": [77.5946, 12.9716] }
}
```

### Find Points Near a Location
```
GET /api/points/near?lng=77.6&lat=12.97&maxDistance=2000
```

### Create a Polygon
```http
POST /api/polygons
Content-Type: application/json

{
  "name": "Test Zone",
  "geometry": {
    "type": "Polygon",
    "coordinates": [[[77.58,12.96],[77.62,12.96],[77.62,12.99],[77.58,12.99],[77.58,12.96]]]
  }
}
```

### Find Points Inside a Polygon
```
GET /api/points/within-polygon/<polygonId>
```

### Find Polygons Containing a Point
```
GET /api/polygons/contains-point?lng=77.60&lat=12.975
```

---

## 🧪 Testing with Postman / Curl

- Import endpoints into Postman  
- Or run curl commands like:

```bash
curl -X POST http://localhost:4000/api/points   -H "Content-Type: application/json"   -d '{"name":"Cafe","location":{"type":"Point","coordinates":[77.6,12.97]}}'
```

---

## 📦 Tech Stack

- **Node.js** + **Express.js**
- **MongoDB** (spatial database with 2dsphere index)
- **Mongoose** (ODM)
- **Celebrate / Joi** (input validation)
- **Nodemon** (dev)
- **Helmet, CORS, Morgan** (security & logging)

---
