const liveBadge = document.getElementById("liveBadge");
const liveText = document.getElementById("liveText");
const todayHours = document.getElementById("todayHours");

function updateHours() {
  const now = new Date();
  const seattleTime = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23"
  }).formatToParts(now);
  const hour = Number(seattleTime.find((part) => part.type === "hour").value);
  const minute = Number(seattleTime.find((part) => part.type === "minute").value);
  const time = hour * 60 + minute;
  const isOpen = time >= 11 * 60 + 30 && time < 21 * 60;

  liveBadge.classList.toggle("closed", !isOpen);
  liveText.textContent = isOpen ? "Open now" : "Closed now";
  todayHours.textContent = isOpen
    ? "Open until 9:00 PM"
    : time < 11 * 60 + 30
      ? "Opens today at 11:30 AM"
      : "Opens tomorrow at 11:30 AM";
}

updateHours();
window.setInterval(updateHours, 60_000);

for (const formId of ["quoteForm", "signupForm"]) {
  const form = document.getElementById(formId);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = form.querySelector(".form-msg");
    message.textContent = "This preview form isn't connected yet. Please call (206) 448-6688 to get in touch.";
  });
}
