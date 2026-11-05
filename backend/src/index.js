const ALLOWED_ORIGINS = [
  "https://user-management-system-live.vercel.app",
  "https://user-management-system-phi.vercel.app",
  "https://user-management-system.aprameyak.workers.dev",
  "http://localhost:3000",
];

function cors(request) {
  const origin = request.headers.get("Origin");
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function json(request, status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...cors(request) },
  });
}

async function readUser(request, { requireAll }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return { error: "Invalid JSON body" };
  }
  const userId = typeof body.userId === "string" ? body.userId.trim() : "";
  if (!userId || userId.length > 100) return { error: "userId is required" };
  if (!requireAll) return { userId };

  const username = typeof body.username === "string" ? body.username.trim() : "";
  const age = Number(body.age);
  if (!username || username.length > 100) return { error: "username is required" };
  if (!Number.isInteger(age) || age < 0 || age > 150) return { error: "age must be a whole number between 0 and 150" };
  return { userId, username, age };
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const method = request.method;

    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors(request) });
    }

    if (pathname === "/getusers" && method === "GET") {
      const { results } = await env.DB.prepare(
        "SELECT user_id AS userId, username, age FROM users ORDER BY created_at"
      ).all();
      return json(request, 200, { items: results });
    }

    if (pathname === "/insertuser" && method === "POST") {
      const user = await readUser(request, { requireAll: true });
      if (user.error) return json(request, 400, { message: user.error });
      const existing = await env.DB.prepare("SELECT 1 FROM users WHERE user_id = ?").bind(user.userId).first();
      if (existing) return json(request, 409, { message: "A user with that ID already exists" });
      await env.DB.prepare("INSERT INTO users (user_id, username, age) VALUES (?, ?, ?)")
        .bind(user.userId, user.username, user.age)
        .run();
      return json(request, 201, { message: "User added successfully" });
    }

    if (pathname === "/edituser" && method === "PUT") {
      const user = await readUser(request, { requireAll: true });
      if (user.error) return json(request, 400, { message: user.error });
      const { meta } = await env.DB.prepare("UPDATE users SET username = ?, age = ? WHERE user_id = ?")
        .bind(user.username, user.age, user.userId)
        .run();
      if (!meta.changes) return json(request, 404, { message: "User not found" });
      return json(request, 200, { message: "User updated successfully" });
    }

    if (pathname === "/deleteuser" && method === "DELETE") {
      const user = await readUser(request, { requireAll: false });
      if (user.error) return json(request, 400, { message: user.error });
      const { meta } = await env.DB.prepare("DELETE FROM users WHERE user_id = ?").bind(user.userId).run();
      if (!meta.changes) return json(request, 404, { message: "User not found" });
      return json(request, 200, { message: "User deleted successfully" });
    }

    return json(request, 404, { message: "Not found" });
  },
};
