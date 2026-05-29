import { httpHelper } from '../utils/httpHelper';

/**
 * Transmits a subscription request to the secure backend endpoint.
 * Tier 3 Infrastructure Layer.
 */
export async function sendWelcomeEmail(userEmail) {
    const payload = { email: userEmail };
    
    // Calls POST /api/subscribe on your FastAPI backend
    return await httpHelper.post("/subscribe", payload);
}