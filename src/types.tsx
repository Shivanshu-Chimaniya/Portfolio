
interface Education {
    degreeTitle: string;
    institution: string;
    location: string;
    dateRange: string;
    topics: string[];
    current: boolean;
}


interface Certificate {
    title: string;
    date: string;
    description: string;
    url: string;
    image: {
        url: string;
        alt: string;
    }
}

interface Work {
    title: string;
    company: string;
    location: string;
    dateRange: string;
    description: string;
    skills: string[];
}


export type { Education, Certificate, Work };