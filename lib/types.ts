export type Van = {
    id: number;
    name: string;
    description: string;
    price: number;
    image_url: string;
    type: 'simple' | 'luxury' | 'rugged',
    owner_id: string;
}

export type User = {
    id: string;
    name: string;
    email: string;
    password: string;
    created_at: string;
    updated_at: string;
}