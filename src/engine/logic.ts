export async function decodeJwt(token: string) {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) throw new Error('Invalid JWT format. Must contain 3 parts separated by dots.');
        
        const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
        const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
        
        // Calculate expiration if present
        let isExpired = false;
        let expiresAt = 'N/A';
        if (payload.exp) {
            const expDate = new Date(payload.exp * 1000);
            isExpired = Date.now() > expDate.getTime();
            expiresAt = expDate.toISOString();
        }

        return { 
            success: true, 
            header: JSON.stringify(header),
            payload: JSON.stringify(payload),
            isExpired,
            expiresAt,
            error: ''
        };
    } catch (e: any) {
        return { success: false, header: '{}', payload: '{}', isExpired: false, expiresAt: '', error: e.message };
    }
}

export async function decodeBase64(encodedStr: string) {
    try {
        const decoded = Buffer.from(encodedStr, 'base64').toString('utf8');
        return { success: true, result: decoded, error: '' };
    } catch (e: any) {
        return { success: false, result: '', error: e.message };
    }
}
