const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''

async function post(path, body) {
    try {
        const res = await fetch(`${BASE_URL}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        })

        let data
        try {
            data = await res.json()
        } catch {
            // Server didn't return JSON (e.g. a 404/500 HTML page) — most likely
            // NEXT_PUBLIC_API_BASE_URL is missing/wrong, or the API route crashed.
            return {
                success: false,
                message: `Request to ${path} failed (HTTP ${res.status}). Check NEXT_PUBLIC_API_BASE_URL and server logs.`,
            }
        }

        if (!res.ok && data.success === undefined) {
            return { success: false, message: data.message || `Request failed (HTTP ${res.status})` }
        }

        return data
    } catch (error) {
        console.log(`error calling ${path} (service) => `, error)
        return { success: false, message: 'Could not reach the server. Is it running, and is NEXT_PUBLIC_API_BASE_URL set correctly?' }
    }
}

export const register_me = (formData) => post('/api/auth/register', formData)
export const login_me = (formData) => post('/api/auth/login', formData)
export const forget_password = (formData) => post('/api/auth/forgetPassword', formData)
