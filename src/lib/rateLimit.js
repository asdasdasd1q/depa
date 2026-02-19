const rateLimitMap = new Map();

export function rateLimit({ interval = 15 * 60 * 1000, maxRequests = 5 } = {}) {
    return function checkRateLimit(ip) {
        const now = Date.now();
        const key = ip || 'unknown';

        if (!rateLimitMap.has(key)) {
            rateLimitMap.set(key, { count: 1, firstRequest: now });
            return { allowed: true, remaining: maxRequests - 1 };
        }

        const entry = rateLimitMap.get(key);

        if (now - entry.firstRequest > interval) {
            rateLimitMap.set(key, { count: 1, firstRequest: now });
            return { allowed: true, remaining: maxRequests - 1 };
        }

        if (entry.count >= maxRequests) {
            return { allowed: false, remaining: 0 };
        }

        entry.count++;
        return { allowed: true, remaining: maxRequests - entry.count };
    };
}

// Clean up old entries periodically
if (typeof setInterval !== 'undefined') {
    setInterval(() => {
        const now = Date.now();
        for (const [key, entry] of rateLimitMap.entries()) {
            if (now - entry.firstRequest > 30 * 60 * 1000) {
                rateLimitMap.delete(key);
            }
        }
    }, 5 * 60 * 1000);
}
