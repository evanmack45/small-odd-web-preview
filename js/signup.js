(function () {
  var endpoint = (window.SOW && window.SOW.SIGNUP_ENDPOINT) ? String(window.SOW.SIGNUP_ENDPOINT).trim() : "";
  var form = document.getElementById("signup-form");
  var thanks = document.getElementById("signup-thanks");
  var note = document.getElementById("signup-note");
  var button = document.getElementById("signup-submit");
  var email = document.getElementById("signup-email");
  var ref = document.getElementById("signup-ref");
  if (!form || !button || !ref) return;

  var params = new URLSearchParams(window.location.search);
  var fromQuery = (params.get("ref") || "").trim();
  ref.value = fromQuery || "direct";

  if (!endpoint) {
    form.setAttribute("aria-disabled", "true");
    button.disabled = true;
    if (email) email.disabled = true;
    if (note) note.hidden = false;
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    return;
  }

  form.action = endpoint;
  form.method = "post";
  form.target = "signup-sink";
  button.disabled = false;
  if (email) email.disabled = false;
  if (note) note.hidden = true;

  form.addEventListener("submit", function () {
    window.setTimeout(function () {
      form.hidden = true;
      if (note) note.hidden = true;
      if (thanks) thanks.hidden = false;
    }, 400);
  });
})();
