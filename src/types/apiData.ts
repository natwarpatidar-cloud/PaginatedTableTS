type Name = {
    title: string,
    first: string,
    last: string
}



export interface User {
    id: number;
    email: string;
    name: Name,
    gender: string;
    phone: string;
    picture: {
        large: string;
        medium: string;
        thumbnail: string;
    }
}