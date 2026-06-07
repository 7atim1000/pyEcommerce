// Get base URL from environment
const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL;

// For save token
export const saveTokens = (tokens) => {
    localStorage.setItem("access_token", tokens.access);
    localStorage.setItem("refresh_token", tokens.refresh);
};

// For clear token 
export const clearTokens = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
};

// For get token
export const getAccessToken = () => {
    return localStorage.getItem("access_token");
}; 

// Refresh token function
export const refreshToken = async () => {
    const refresh = localStorage.getItem('refresh_token');
    if (!refresh) return false;
    
    try {
        const response = await fetch(`${BASE_URL}/api/token/refresh/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh })
        });
        
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('access_token', data.access);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Refresh failed:', error);
        return false;
    }
};

// Auth fetch
export const authFetch = async (url, options = {}) => {
    console.log("=== authFetch START ===");
    console.log("URL:", url);
    
    let token = getAccessToken();
    console.log("Raw token from localStorage:", token);
    console.log("Token exists?", !!token);
    
    // Check if token is expired
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            console.log("Token payload:", payload);
            const isExpired = payload.exp * 1000 < Date.now();
            console.log("Is expired?", isExpired);
            
            if (isExpired) {
                console.log("Token expired, attempting refresh...");
                const refreshed = await refreshToken();
                if (refreshed) {
                    token = getAccessToken();
                    console.log("New token after refresh:", token);
                } else {
                    console.log("Refresh failed, redirecting to login");
                    window.location.href = '/login';
                    throw new Error('Token expired, please login again');
                }
            }
        } catch (e) {
            console.error('Token error:', e);
            window.location.href = '/login';
            throw new Error('Invalid token');
        }
    }
    
    const headers = options.headers ? { ...options.headers } : {};
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
        console.log("Added Authorization header:", headers["Authorization"]);
    } else {
        console.log("NO TOKEN - Authorization header NOT added");
    }
    headers["Content-Type"] = "application/json";
    
    console.log("Final headers being sent:", headers);
    console.log("=== authFetch END ===");
    
    return fetch(url, { ...options, headers });
};