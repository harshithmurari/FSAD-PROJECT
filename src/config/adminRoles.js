export const ADMIN_CREDENTIALS = {
    password: 'Harsh@2007', // Default password for all admins for simulation purposes
};

export const adminRoles = {
    mainAdmins: [
        { email: 'mainadmin@gmail.com', role: 'MAIN_ADMIN', name: 'Main Admin' }
    ],
    zonalAdmins: [
        { email: 'southadmin@gmail.com', role: 'ZONAL_ADMIN', zone: 'South', name: 'South Admin' },
        { email: 'northadmin@gmail.com', role: 'ZONAL_ADMIN', zone: 'North', name: 'North Admin' },
        { email: 'eastadmin@gmail.com', role: 'ZONAL_ADMIN', zone: 'East', name: 'East Admin' },
        { email: 'westadmin@gmail.com', role: 'ZONAL_ADMIN', zone: 'West', name: 'West Admin' }
    ],
};

export const getRoleByEmail = (email) => {
    const main = adminRoles.mainAdmins.find(a => a.email === email);
    if (main) return main;

    const zonal = adminRoles.zonalAdmins.find(a => a.email === email);
    if (zonal) return zonal;


    return { email, role: 'USER', name: email.split('@')[0] };
};
