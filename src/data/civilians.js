export const initialCivilians = [
    {
        email: "user@gmail.com",
        password: "password123",
        mobile: "9876543210",
        zone: "South",
        state: "Andhra Pradesh",
        role: "CIVILIAN",
        name: "Normal Citizen"
    }
];

export const getCivilians = () => {
    try {
        const data = localStorage.getItem('civilians');
        if (data) return JSON.parse(data);
    } catch (e) {
        console.error("Local storage error", e);
    }

    localStorage.setItem('civilians', JSON.stringify(initialCivilians));
    return initialCivilians;
};

export const addCivilian = (civilian) => {
    const current = getCivilians();
    current.push(civilian);
    localStorage.setItem('civilians', JSON.stringify(current));
};
