export const statesByZone = {
    South: ['Andhra Pradesh', 'Telangana', 'Karnataka', 'Kerala', 'Tamil Nadu'],
    North: ['Delhi', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Uttarakhand', 'Himachal Pradesh', 'Jammu & Kashmir'],
    West: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Goa'],
    East: ['West Bengal', 'Odisha', 'Bihar', 'Jharkhand', 'Assam']
    // ... and so on
};

export const getZoneForState = (stateName) => {
    for (const [zone, states] of Object.entries(statesByZone)) {
        if (states.includes(stateName)) return zone;
    }
    return 'Unknown';
};

export const mockUsers = [
    // MAIN ADMIN
    { email: 'admin.govt@gmail.com', password: 'password', role: 'MAIN_ADMIN', name: 'Super Admin', zone: 'All', state: 'All', constituency: 'All' },

    // ZONAL ADMINS
    { email: 'admin_south@gmail.com', password: 'password', role: 'ZONAL_ADMIN', name: 'South Admin', zone: 'South', state: 'All', constituency: 'All' },
    { email: 'admin_north@gmail.com', password: 'password', role: 'ZONAL_ADMIN', name: 'North Admin', zone: 'North', state: 'All', constituency: 'All' },
    { email: 'admin_east@gmail.com', password: 'password', role: 'ZONAL_ADMIN', name: 'East Admin', zone: 'East', state: 'All', constituency: 'All' },
    { email: 'admin_west@gmail.com', password: 'password', role: 'ZONAL_ADMIN', name: 'West Admin', zone: 'West', state: 'All', constituency: 'All' },


    // POLITICIANS (politician_state_constituency@gmail.com)
    { email: 'politician_andhrapradesh_vijayawada@gmail.com', password: 'password', role: 'POLITICIAN', name: 'Vijayawada MLA', zone: 'South', state: 'Andhra Pradesh', constituency: 'Vijayawada' },
    { email: 'politician_telangana_hyderabad@gmail.com', password: 'password', role: 'POLITICIAN', name: 'Hyderabad MLA', zone: 'South', state: 'Telangana', constituency: 'Hyderabad' },
    { email: 'politician_maharashtra_pune@gmail.com', password: 'password', role: 'POLITICIAN', name: 'Pune MLA', zone: 'West', state: 'Maharashtra', constituency: 'Pune' },

    // CITIZENS (Normal names)
    { email: 'vijay@gmail.com', password: 'password', role: 'USER', name: 'Vijay Kumar', zone: 'South', state: 'Andhra Pradesh', constituency: 'Vijayawada' },
    { email: 'ravi@gmail.com', password: 'password', role: 'USER', name: 'Ravi Teja', zone: 'South', state: 'Telangana', constituency: 'Hyderabad' },
    { email: 'amit@gmail.com', password: 'password', role: 'USER', name: 'Amit Sharma', zone: 'West', state: 'Maharashtra', constituency: 'Pune' }
];

export const mockIssues = [];

export const mockAnalytics = {
    totalUsers: 1542,
    totalIssues: 0,
    resolvedIssues: 0,
};

export const mockComments = [];
