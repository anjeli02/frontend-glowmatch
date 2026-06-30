export type Role = "tenant_admin" | "customer";

export type User = {
    id: string;
    name: string;
    email: string;
    role: Role;
};

export type LoginRespone = {
    user: User;
    token: string;
};

export type LoginInput = {
    email: string;
    password: string;
};

export type RegisterInput = {
    name: string;
    email: string;
    password: string;
};
