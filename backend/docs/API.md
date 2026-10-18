# FlexiFile Backend API Endpoints

<p>
  <img src="https://img.shields.io/badge/Base-/api/v1-22c55e?style=flat-square"/>
  <img src="https://img.shields.io/badge/Format-multipart/form--data-0ea5e9?style=flat-square"/>
</p>

## Global API Conventions

### Response Shape
All endpoints strictly return one of two allowed JSON shapes handled by the Presentation tier:

**Success (`GlobalSuccessResponse`):**
```json
{
  "data": {
    "job_id": "12345-abcde",
    "status": "completed",
    "download_url": "/api/v1/download/12345-abcde"
  },
  "message": "Conversion job successfully started."
}

Failure:

```py
{
  "error": "ERROR_CODE",
  "message": "Human readable message",
  "cause": "Cause of error",
  "valid_example": "Example of valid inputs"
}
```
(Note: `cause` and `valid_example` are optional fields that only appear if applicable).
## 📡 Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Liveness check |
| `GET` | `/stats` | Conversion counters |
| `GET` | `/formats/{category}` | Supported conversions |
| `POST` | `/convert/{category}` | Convert a file |
| `GET` | `/download/{job_id}` | Download output |

| Method | Path | Description | Response | Type |
|--------|------|-------------|----------|------|
| `GET` | `/` | API root liveness check | `GlobalSuccessResponse` |
| `GET` | `/health` | Detailed service health metrics | `GlobalSuccessResponse` |
| `GET` | `/stats` | Global conversion statistics | `GlobalSuccessResponse` |
| `POST` | `/subscribe` | Newsletter / Welcome email dispatcher | `GlobalSuccessResponse` |
| `GET` | `/formats/{category}` | Lists supported conversion pairs | `GlobalSuccessResponse` |
| `POST` | `/convert/{category}` | Initiates a file conversion job | `GlobalSuccessResponse` |
| `GET` | `/download/{job_id}` | Retrieves the processed output file | `FileResponse` |
| `POST` | `/chat` | Streams chatbot assistant responses | `text/event-stream` |

Supported categories: `document`, `image`, `media`, `archive`, `data`.

## 🔁 Convert Request

**Path:** `/convert/{category}`  
**Body:** `multipart/form-data`

| Field | Type | Notes |
|-------|------|----------|
| `input_file` | file | Uploaded file |
| `target_format` | string | Extension without dot |

**Response:** `GlobalSuccessResponse[ConversionResponse]`

| Field | Type | Description |
|------|------|-------------|
| `job_id` | string | Conversion job id |
| `status` | enum | `completed` on success |
| `download_url` | string | URL to retrieve the processed file |

## 💬 Chat Request

**Path:** `/chat`  
**Body:** `application/json`

| Field | Type | Notes |
|-------|------|----------|
| `messages` | list[object] | Array containing objects with `role` (string) and `content` (string) |

**Response:** `text/event-stream`
Returns an asynchronous stream of string tokens directly from the Groq API for real-time frontend rendering.

## ❗ Error Codes (Common)

| Status | Code | Meaning |
|--------|---------|-------|
| `400` | `BAD_REQUEST` | Invalid input (missing filename, bad headers) |
| `413` | `PAYLOAD_TOO_LARGE` | File too large |
| `422` | `UNSUPPORTED_FORMAT` | Unsupported conversion pair |
| `500` | `CONVERSION_FAILED` | Conversion failed |
| `503` | `SERVICE_UNAVAILABLE` | External API network failure |
| `504` | `TIMEOUT` | Conversion timed out |

<p align="center">
  <sub>← <a href="../README.md">Back to Backend README</a></sub>
</p>
