export const onRequestPost: PagesFunction = async (context) => {
  // JSON RESPONSE ->
  function json(data: unknown, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  }

  // DNS MX CHECK -->
  async function hasMX(domain: string) {
    const res = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${domain}&type=MX`,
      { headers: { Accept: "application/dns-json" } },
    );

    if (!res.ok) return false;

    const data = (await res.json()) as { Answer?: unknown[] };

    return Array.isArray(data.Answer) && data.Answer.length > 0;
  }

  try {
    const form = await context.request.formData();

    const email = String(form.get("email") ?? "").trim();
    const tag = String(form.get("tag") ?? "artform");
    const honeypot = String(form.get("website") ?? "");
    const timestamp = Number(form.get("timestamp"));

    // EMAIL VALIDATION --->
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json(
        {
          error: {
            title: "Invalid email.",
            detail: "Please enter a valid email address.",
          },
        },
        400,
      );
    }

    // REFERER ---->
    const referer = context.request.headers.get("referer") || "";

    try {
      if (new URL(referer).origin !== "https://wqon.art") {
        return json(
          {
            error: {
              title: "Forbidden.",
              detail: "Invalid request origin.",
            },
          },
          403,
        );
      }
    } catch {
      return json(
        {
          error: {
            title: "Forbidden.",
            detail: "Invalid request origin.",
          },
        },
        403,
      );
    }

    // TIMESTAMP ----->
    if (timestamp && Date.now() - timestamp < 2000) {
      return json(
        { error: { title: "Too fast.", detail: "Please try again." } },
        400,
      );
    }

    // HONEYPOT ------>
    if (honeypot.trim() !== "") {
      return json(
        {
          error: {
            title: "Bot detected.",
            detail: "Get lost, robot!",
          },
        },
        400,
      );
    }

    // DNS MX PROTECTION ------->
    const domain = email.split("@")[1];

    if (!(await hasMX(domain))) {
      return json(
        {
          error: {
            title: "Invalid email domain.",
            detail: "This domain cannot receive emails.",
          },
        },
        400,
      );
    }

    // <-------- EMAILOCTOPUS API -------->
    const apiKey = context.env.OCTOPUS_API;
    const listId = context.env.OCTOPUS_ID;

    const eoRes = await fetch(
      `https://api.emailoctopus.com/lists/${listId}/contacts`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          email_address: email,
          status: "subscribed",
          tags: {
            [tag]: true,
          },
        }),
      },
    );

    const eoText = await eoRes.text();

    let eoData: any = null;

    try {
      eoData = eoText ? JSON.parse(eoText) : null;
    } catch {
      // Invalid JSON
    }

    if (!eoRes.ok) {
      return json(
        {
          error: {
            title: "Subscription failed.",
            detail:
              eoData?.message ||
              eoData?.error?.message ||
              "EmailOctopus couldn’t process your request.",
          },
        },
        eoRes.status,
      );
    }

    return json({ success: true });
  } catch (error) {
    console.error("Newsletter error:", error);

    return json(
      {
        error: {
          title: "Internal server error.",
          detail: "Something went wrong. Please try again later.",
        },
      },
      500,
    );
  }
};
