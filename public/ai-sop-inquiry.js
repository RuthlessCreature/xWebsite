const form = document.getElementById("lead-form");
const status = document.getElementById("lead-status");
const button = form.querySelector("button[type=submit]");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  button.disabled = true;
  status.textContent = "Submitting request…";
  try {
    const payload = Object.fromEntries(new FormData(form));
    payload.source = location.pathname;
    payload.campaign = new URLSearchParams(location.search).get("utm_campaign") || "";
    const response = await fetch("/ai-sop/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "We could not submit your request.");
    if (data.emailSent) {
      status.textContent = "Request sent to Yusuf. Reference: " + data.reference;
      form.reset();
      return;
    }
    const link = document.createElement("a");
    link.href = data.fallbackMailto;
    link.textContent = "Email Yusuf with this reference";
    status.textContent = "Request saved. We could not notify Yusuf automatically. ";
    status.append(link, " Reference: " + data.reference);
  } catch (error) {
    status.textContent = error.message + " Try again or email contact@xiaodu.tech.";
  } finally {
    button.disabled = false;
  }
});
button.disabled = false;
