# Exemple Backend Auth (Optionnel)

Ce fichier montre une implémentation Express simplifiée avec JWT et rôles `client` / `admin`.

## Endpoints

- `POST /api/auth/register` (client)
- `POST /api/auth/login` (client)
- `POST /api/admin/login` (admin)

## Exemple rapide (Express)

```js
import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

const users = [
  { id: "1", name: "Admin", email: "admin@hairconcept.fr", password: "admin123", role: "admin" },
];

router.post("/auth/register", (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  if (users.some((u) => u.email === email)) {
    return res.status(409).json({ message: "Email already used" });
  }

  const user = { id: String(Date.now()), name: fullName, email, password, role: "client" };
  users.push(user);

  const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
  return res.status(201).json({ id: user.id, fullName: user.name, email: user.email, role: user.role, token });
});

router.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password && u.role === "client");

  if (!user) {
    return res.status(401).json({ message: "Invalid client credentials" });
  }

  const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
  return res.json({ id: user.id, fullName: user.name, email: user.email, role: user.role, token });
});

router.post("/admin/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password && u.role === "admin");

  if (!user) {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }

  const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: "12h" });
  return res.json({ id: user.id, fullName: user.name, email: user.email, role: user.role, token });
});

export default router;
```

## Middleware JWT + rôle

```js
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing token" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const requireRole = (role) => (req, res, next) => {
  if (req.user?.role !== role) {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
};
```

## Exemple protection routes

```js
app.get("/api/client/me", requireAuth, requireRole("client"), handler);
app.get("/api/admin/dashboard", requireAuth, requireRole("admin"), handler);
```
