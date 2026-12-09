// src/pages/api/unlock-1f.ts
import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = await request.json();
    const inputPassword = String(body?.password || "");
    const validPassword = import.meta.env.BOARD_PASSWORD;

    if (!validPassword || inputPassword !== validPassword) {
      return new Response(
        JSON.stringify({ ok: false, message: "Password salah!" }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      );
    }

    // Set HttpOnly cookie agar aman dan tidak bisa diakali lewat Console browser
    cookies.set("1f_session", "authenticated", {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: import.meta.env.PROD,
      maxAge: 60 * 60 * 6, // Berlaku 6 jam
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(
      JSON.stringify({ ok: false, message: "Request tidak valid." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }
};

export const DELETE: APIRoute = async ({ cookies }) => {
  cookies.delete("1f_session", { path: "/" });
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
