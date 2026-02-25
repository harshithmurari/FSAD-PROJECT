export const STATE_CODES = {
    'Andhra Pradesh': 'ap',
    'Arunachal Pradesh': 'ar',
    'Assam': 'as',
    'Bihar': 'br',
    'Chhattisgarh': 'cg',
    'Goa': 'ga',
    'Gujarat': 'gj',
    'Haryana': 'hr',
    'Himachal Pradesh': 'hp',
    'Jharkhand': 'jh',
    'Karnataka': 'ka',
    'Kerala': 'kl',
    'Madhya Pradesh': 'mp',
    'Maharashtra': 'mh',
    'Manipur': 'mn',
    'Meghalaya': 'ml',
    'Mizoram': 'mz',
    'Nagaland': 'nl',
    'Odisha': 'or',
    'Punjab': 'pb',
    'Rajasthan': 'rj',
    'Sikkim': 'sk',
    'Tamil Nadu': 'tn',
    'Telangana': 'ts',
    'Tripura': 'tr',
    'Uttar Pradesh': 'up',
    'Uttarakhand': 'uk',
    'West Bengal': 'wb'
};

const ZONES = ['north', 'south', 'east', 'west'];

export const determineUserRole = (email) => {
    if (!email || !email.endsWith('@gmail.com')) {
        return null; // Invalid email format
    }

    const localPart = email.split('@')[0].toLowerCase();

    // 1. MAIN ADMIN (INDIA)
    if (localPart === 'admin_india') {
        return {
            role: 'MAIN_ADMIN',
            expectedPassword: 'adminheil',
            name: 'Super Admin (India)',
            state: 'All',
            zone: 'All',
            constituency: 'All'
        };
    }

    // 2. ZONAL ADMINS (4 ONLY) -> <zone>_admin@gmail.com
    if (localPart.endsWith('_admin')) {
        const zoneMatch = localPart.replace('_admin', '');
        if (ZONES.includes(zoneMatch)) {
            return {
                role: 'ZONAL_ADMIN',
                expectedPassword: `admin.${zoneMatch}`,
                name: `${zoneMatch.charAt(0).toUpperCase() + zoneMatch.slice(1)} Zone Admin`,
                zone: zoneMatch.charAt(0).toUpperCase() + zoneMatch.slice(1),
                state: 'All',
                constituency: 'All'
            };
        }
    }

    // 3. STATE POLITICIANS (ONLY ONE PER STATE) -> <statecode>_politician@gmail.com
    if (localPart.endsWith('_politician')) {
        const stateCode = localPart.replace('_politician', '');

        // Match stateCode back to State Name
        let matchedStateName = null;
        for (const [stateName, code] of Object.entries(STATE_CODES)) {
            if (code === stateCode) {
                matchedStateName = stateName;
                break;
            }
        }

        if (matchedStateName) {
            return {
                role: 'POLITICIAN',
                expectedPassword: `politician.${stateCode}`,
                name: `${matchedStateName} Representative`,
                state: matchedStateName,
                zone: 'Assigned Zone',
                constituency: 'State Level'
            };
        }
    }

    // 4. MODERATOR
    if (localPart === 'moderator') {
        return {
            role: 'MODERATOR',
            expectedPassword: 'moderator.29',
            name: 'System Moderator',
            state: 'All',
            zone: 'All',
            constituency: 'All'
        };
    }

    return null; // Passes to Civilian logic if not recognized
};
