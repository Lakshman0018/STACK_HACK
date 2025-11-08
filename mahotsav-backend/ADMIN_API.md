# Admin API Documentation

## Admin Credentials

Only the following 4 admin accounts can access the admin panel:

| Username      | Password      |
|---------------|---------------|
| 231fa04d78    | anushka       |
| 231fa04d83    | abhinandana   |
| 231fa04d25    | likitha       |
| 231fa04d94    | nissar        |

## Authentication

### Admin Login
**POST** `/api/admin/login`

**Request Body:**
```json
{
  "username": "231fa04d78",
  "password": "anushka"
}
```

**Response:**
```json
{
  "ok": true,
  "message": "Admin login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "username": "231fa04d78"
  }
}
```

**Note:** The token expires in 24 hours. Include it in all subsequent requests as:
```
Authorization: Bearer <token>
```

---

## Dashboard Endpoints

### Get Dashboard Data
**GET** `/api/admin/dashboard`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `paid_status` (optional): Filter by payment status (`paid`, `unpaid`, `pending`)
- `search` (optional): Search by MHID, name, college ID, or email
- `sort` (optional): Sort order (default: `-createdAt`)

**Response:**
```json
{
  "ok": true,
  "participants": [
    {
      "_id": "...",
      "mhid": "MH26000001",
      "full_name": "John Doe",
      "college_id": "231fa04d78",
      "phone": "1234567890",
      "email": "john@example.com",
      "gender": "male",
      "dob": "2000-01-01",
      "event_name": "Dance",
      "paid_status": "pending",
      "createdAt": "2025-11-07T...",
      "updatedAt": "2025-11-07T..."
    }
  ],
  "stats": {
    "total": 100,
    "paid": 50,
    "unpaid": 30,
    "pending": 20
  }
}
```

---

### Get Pending Payments
**GET** `/api/admin/participants/pending`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "ok": true,
  "count": 20,
  "participants": [...]
}
```

---

### Approve/Update Payment Status
**PATCH** `/api/admin/participants/:mhid/approve`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "paid_status": "paid"
}
```

**Valid values:** `paid`, `unpaid`, `pending`

**Response:**
```json
{
  "ok": true,
  "message": "Payment status updated to paid",
  "participant": {...}
}
```

---

### Get Participant Details
**GET** `/api/admin/participants/:mhid`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "ok": true,
  "participant": {...}
}
```

---

### Get Statistics
**GET** `/api/admin/stats`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "ok": true,
  "stats": {
    "total": 100,
    "paid": 50,
    "unpaid": 30,
    "pending": 20,
    "byGender": {
      "male": 60,
      "female": 38,
      "others": 2
    },
    "recentRegistrations": 15
  }
}
```

---

### Delete Participant
**DELETE** `/api/admin/participants/:mhid`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "ok": true,
  "message": "Participant deleted successfully",
  "participant": {...}
}
```

---

## Workflow

1. **Admin Login:** Admin logs in with credentials → receives JWT token
2. **View Dashboard:** Admin views all registrations with payment status
3. **Filter Pending:** Admin can filter to see only pending payments
4. **Approve Payment:** Admin updates payment status from `pending` to `paid`
5. **Monitor Stats:** Admin can view overall statistics

---

## Installation

After adding the admin functionality, install the new dependency:

```bash
cd mahotsav-backend
npm install
```

This will install `jsonwebtoken` which is required for admin authentication.

---

## Security Notes

- Admin credentials are hardcoded in the backend (not stored in database)
- JWT tokens expire after 24 hours
- All admin routes require valid JWT token
- Only the 4 specified admin accounts can access the admin panel
