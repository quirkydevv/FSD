import { User } from "../types/user";

const USERS_KEY = "users";
const SESSION_KEY = "sessionUser";

export function getUsers(): User[] {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function saveUser(user: User) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUser(email: string): User | undefined {
  return getUsers().find((u) => u.email === email);
}

export function setSessionUser(user: User) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSessionUser(): User | null {
  const data = sessionStorage.getItem(SESSION_KEY);
  return data ? JSON.parse(data) : null;
}

export function clearSessionUser() {
  sessionStorage.removeItem(SESSION_KEY);
} 