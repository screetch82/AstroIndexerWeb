(() => {
    "use strict";
    const form = document.getElementById("survey");
    const button = form.querySelector("button");
    const error = document.getElementById("error");
    const thanks = document.getElementById("thanks");

    form.addEventListener("submit", async event => {
        event.preventDefault();
        if (button.disabled) return;
        const answers = new FormData(form);
        button.disabled = true;
        button.textContent = "Sending…";
        error.textContent = "";
        try {
            // A single POST to the production contact service, never a tracking link or auto-retry.
            const response = await fetch("https://astro-indexer-web.vercel.app/api/contact", {
                method: "POST",
                credentials: "omit",
                referrerPolicy: "no-referrer",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    kind: "trial-feedback-v1",
                    usage: answers.get("usage"),
                    feedback: answers.get("feedback"),
                    purchase: answers.get("purchase"),
                    website: answers.get("website"),
                }),
            });
            if (response.status !== 200 || (await response.json()).ok !== true) {
                throw new Error("Unconfirmed submission");
            }
            form.hidden = true;
            thanks.hidden = false;
            thanks.focus();
        } catch {
            error.textContent = "We couldn’t confirm delivery. Your answers are still here. Please try again later.";
            button.disabled = false;
            button.textContent = "Send feedback";
        }
    });
    form.hidden = false;
})();
