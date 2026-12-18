# Hotel Room Booking Management System (Module 1)

## Quick Start
1. Open a terminal inside the `backend` folder.
2. Run:
   ```bash
   npm install
   ```
3. Make sure MongoDB is running locally (or update `MONGO_URI` in `.env` with your MongoDB Atlas link).
4. Start the server:
   ```bash
   npm run dev
   ```
   (or `npm start`)

## API Endpoints (`/api/rooms`)
- `POST /api/rooms` — Create a new room
- `GET /api/rooms` — List all rooms (optional `?status=Available&roomType=Deluxe`)
- `GET /api/rooms/:id` — Get one room by ID
- `PUT /api/rooms/:id` — Update a room by ID
- `DELETE /api/rooms/:id` — Delete a room by ID

## Sample Postman JSON Body (`POST /api/rooms`)
```json
{
  "roomNumber": "101",
  "roomType": "Deluxe",
  "pricePerNight": 3500,
  "capacity": 2,
  "amenities": ["WiFi", "AC", "TV"],
  "status": "Available"
}
```
