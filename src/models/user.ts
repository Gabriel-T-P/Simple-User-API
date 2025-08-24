export interface User {
  id: number;
  name: string;
  email: string;
}

export let users: User[] = [
  { id: 1, name: "Gabriel", email: "gabriel@example.com" },
  { id: 2, name: "Thiago", email: "thiago@example.com" }
];
