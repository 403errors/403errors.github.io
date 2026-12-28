export interface Education {
    id: string;
    degree: string;
    field: string;
    institution: string;
    location: string;
    dateRange: string;
    highlight?: string; // Optional notable fact
}

export const educations: Education[] = [
    {
        id: 'iitm',
        degree: 'B.Tech',
        field: 'Naval Architecture & Ocean Engineering',
        institution: 'IIT Madras',
        location: 'Chennai, India',
        dateRange: '2021 – 2025',
        highlight: 'One of the world\'s top engineering institutions. Turns out fluid dynamics and neural networks have more in common than expected.',
    },
];
