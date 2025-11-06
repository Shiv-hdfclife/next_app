import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';


const DATA_PATH = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_PATH, 'users.json');


if (!fs.existsSync(DATA_PATH)) fs.mkdirSync(DATA_PATH);
if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, JSON.stringify([]));


export type User = {
id: string;
email: string;
name?: string;
passwordHash: string;
role?: 'admin' | 'user';
preferences?: Record<string, any>;
};


function readUsers(): User[] {
const raw = fs.readFileSync(USERS_FILE, 'utf-8');
return JSON.parse(raw) as User[];
}


function writeUsers(users: User[]) {
fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}


export function findUserByEmail(email: string) {
return readUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}


export function findUserById(id: string) {
return readUsers().find((u) => u.id === id);
}


export async function createUser({ email, password, name, role = 'user' }: { email: string; password: string; name?: string; role?: 'admin' | 'user' }) {
const users = readUsers();
if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) throw new Error('User exists');
const id = `${Date.now()}`;
const passwordHash = await bcrypt.hash(password, 10);
const user: User = { id, email, name, passwordHash, role, preferences: {} };
users.push(user);
writeUsers(users);
return user;
}


export async function verifyPassword(email: string, password: string) {
const user = findUserByEmail(email);
if (!user) return null;
const ok = await bcrypt.compare(password, user.passwordHash);
return ok ? user : null;
}