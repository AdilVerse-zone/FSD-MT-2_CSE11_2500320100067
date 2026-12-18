# Hotel Room Booking Management System (Modules 1, 2 & 3)

## Quick Start
1. Open a terminal inside the `backend` folder.
2. Run:
   ```bash
   npm install
   npm run dev
   ```

## Endpoints
- **Rooms:** `/api/rooms` (`POST`, `GET`, `GET /:id`, `PUT /:id`, `DELETE /:id`)
- **Customers:** `/api/customers` (`POST`, `GET`, `GET /:id`, `PUT /:id`, `DELETE /:id`)
- **Bookings:**
  - `POST /api/bookings` — Create a room booking
  - `GET /api/bookings` — Retrieve all bookings
  - `GET /api/bookings/:id` — Retrieve booking by ID
  - `GET /api/bookings/customer/:customerId` — Retrieve bookings for a customer
  - `PUT /api/bookings/:id/cancel` — Cancel a booking

## Sample Postman JSON Body (`POST /api/bookings`)
```json
{
  "customerId": "<paste_customer_id_here>",
  "roomId": "<paste_room_id_here>",
  "checkInDate": "2026-12-20",
  "checkOutDate": "2026-12-23",
  "numberOfGuests": 2
}
```
