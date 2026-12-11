import type { APIRoute } from "astro";

export const prerender = false;

const json = (data: object, status = 200) =>
    new Response(JSON.stringify(data), {
        status,
        headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
        },
    });

export const POST: APIRoute = async ({ request }) => {
    try {
        const body = await request.json();
        const inputPassword = String(body?.password ?? "").trim();
        const validPassword = String(
            import.meta.env.BOARD_PASSWORD ?? "",
        ).trim();

        if (!validPassword || inputPassword !== validPassword) {
            return json({ ok: false, message: "Password salah." }, 401);
        }

        return json({ ok: true });
    } catch {
        return json({ ok: false, message: "Request tidak valid." }, 400);
    }
};

export const DELETE: APIRoute = async ({ request }) => {
    try {
        const body = await request.json();
        const inputPassword = String(body?.password ?? "").trim();
        const validPassword = String(
            import.meta.env.BOARD_DELETE_PASSWORD ?? "",
        ).trim();

        if (!validPassword || inputPassword !== validPassword) {
            return json({ ok: false, message: "Password salah." }, 401);
        }

        return json({ ok: true });
    } catch {
        return json({ ok: false, message: "Request tidak valid." }, 400);
    }
};
