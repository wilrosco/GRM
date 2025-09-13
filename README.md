# Global Rights Management (GRM) Platform

## Overview

This platform allows Recklass Rekkids to manage music contracts and distribution partner agreements. Users can upload contract files, select a partner and date, and view available music products.

## Quick Installation & Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the backend server:**
   ```bash
   npm start
   ```

3. **Start the React client (in another terminal):**
   ```bash
   npm run client
   ```

4. **Open your browser at** `http://localhost:3000`

5. **Upload the music contracts and partner contracts files (text format).**

6. **Select the distribution partner and effective date.**

7. **Click "Consult contracts" to view the active contracts grid.**

8. **To test the API, import the included Postman collection (`postman/GRM.postman_collection.json`).**

9. **To run unit tests:**
   ```bash
   npm test
   ```

## API Documentation

- **POST** `/api/grm`
- **Request Body:**
  ```json
  {
    "musicContractsText": "...",
    "partnerContractsText": "...",
    "partnerName": "iTunes",
    "effectiveDate": "2012-03-01"
  }
  ```
- **Response:**
  ```json
  {
    "contracts": [
      {
        "Artist": "Monkey Claw",
        "Title": "Motor Mouth",
        "Usages": ["digital download"],
        "StartDate": "2012-02-01",
        "EndDate": ""
      }
    ]
  }
  ```

## Testing

Run unit tests with:
```bash
npm test
```

## Postman Collection

Import `postman/GRM.postman_collection.json` into Postman to test the API endpoints.

## Deployment


