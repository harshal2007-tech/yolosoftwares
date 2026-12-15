/* Newsletter form / front-end only.
   Wire `ENDPOINT` to your list provider (Mailchimp, Buttondown, a serverless
   function…) and the POST below will send it there. */

const ENDPOINT = ""; // e.g. "https://api.example.com/subscribe"

const form = document.getElementById("newsletter-form");
const input = document.getElementById("email");
const status = document.getElementById("form-status");

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

function setStatus(message, isError = false) {
  status.textContent = message;
  status.style.opacity = message ? "1" : "0";
  if (isError) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

input?.addEventListener("input", () => {
  if (input.getAttribute("aria-invalid") === "true") setStatus("");
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const value = input.value.trim();

  if (!isValidEmail(value)) {
    setStatus("please enter a valid e-mail.", true);
    input.focus();
    return;
  }

  if (!ENDPOINT) {
    form.classList.add("is-sent");
    setStatus("thanks. check your inbox to confirm.");
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  setStatus("signing you up…");

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: value }),
    });

    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    form.classList.add("is-sent");
    setStatus("thanks. check your inbox to confirm.");
  } catch (error) {
    console.error(error);
    button.disabled = false;
    setStatus("something went wrong. please try again.", true);
  }
});
