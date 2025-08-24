import { Request, Response } from "express";
import { users, User } from "../models/user";

// index
export const getUsers = (req: Request, res: Response) => {
  res.json(users);
};

// show
export const getUserById = (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) return res.status(404).json({ message: "Usuário não encontrado" });

  res.json(user);
};

// create
export const createUser = (req: Request, res: Response) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Nome e e-mail são obrigatórios" });
  }

  const newUser: User = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// update
export const updateUser = (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;

  const userIndex = users.findIndex(u => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  users[userIndex] = { ...users[userIndex], name, email };
  res.json(users[userIndex]);
};

// delete
export const deleteUser = (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  const deletedUser = users.splice(userIndex, 1);
  res.json(deletedUser[0]);
};
