# Aethyl API Postman Testing Guide

This guide provides the necessary information to test the Aethyl API using Postman. Since the development server is running locally, all requests should be directed to `http://localhost:3000`.

## ⚙️ Configuration

- **Base URL**: `http://localhost:3000`
- **Headers**: 
  - `Content-Type: application/json`

---

## 🛣 API Endpoints

### 1. List All Escrows
- **Method**: `GET`
- **URL**: `{{BaseURL}}/api/escrow`
- **Response**: Returns a list of all escrow records stored in the database.

### 2. Get Escrow Details
- **Method**: `GET`
- **URL**: `{{BaseURL}}/api/escrow/{id}`
- **Note**: Replace `{id}` with a valid MongoDB valid ObjectId (e.g., `65f1a2b3c4d5e6f7a8b9c0d1`).

### 3. Create Escrow
- **Method**: `POST`
- **URL**: `{{BaseURL}}/api/escrow/create`
- **Body (JSON)**:
  ```json
  {
    "payer": "0x123...",
    "payee": "0x456...",
    "amount": "1.5",
    "escrowId": "1",
    "txHash": "0x789..."
  }
  ```

### 4. Fund Escrow
- **Method**: `POST`
- **URL**: `{{BaseURL}}/api/escrow/fund`
- **Body (JSON)**:
  ```json
  {
    "id": "OBJECT_ID_FROM_CREATE",
    "escrowId": "1",
    "txHash": "0xabc..."
  }
  ```

### 5. Release Funds
- **Method**: `POST`
- **URL**: `{{BaseURL}}/api/escrow/release`
- **Body (JSON)**:
  ```json
  {
    "id": "OBJECT_ID_FROM_CREATE",
    "txHash": "0xdef..."
  }
  ```

### 6. Refund Escrow
- **Method**: `POST`
- **URL**: `{{BaseURL}}/api/escrow/refund`
- **Body (JSON)**:
  ```json
  {
    "id": "OBJECT_ID_FROM_CREATE",
    "txHash": "0xghi..."
  }
  ```

---

## 🚀 How to Test in Postman

1. **Start Postman**: Open the Postman desktop application.
2. **Create Request**: Click the **+** button to create a new request tab.
3. **Set Method & URL**: Choose the appropriate HTTP method (`GET` or `POST`) and enter the URL (e.g., `http://localhost:3000/api/escrow`).
4. **Set Headers**: Go to the **Headers** tab and add `Content-Type` with value `application/json`.
5. **Set Body (for POST)**:
   - Go to the **Body** tab.
   - Select **raw**.
   - Choose **JSON** from the dropdown menu.
   - Paste the JSON payload provided above.
6. **Send Request**: Click the **Send** button and observe the response in the bottom panel.
