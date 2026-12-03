export interface IUser {
    id: number;
    name: string; 
    email: string;
    password: string;
    age?: number | null;
    is_active: boolean;
}