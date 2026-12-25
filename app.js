(() => {
  const jsonInput = document.getElementById("json-input");
  const formatBtn = document.getElementById("format-btn");
  const minifyBtn = document.getElementById("minify-btn");
  const copyBtn = document.getElementById("copy-btn");
  const clearBtn = document.getElementById("clear-btn");
  const statusBanner = document.getElementById("status-banner");

  function showStatus(message, type) {
    statusBanner.textContent = message;
    statusBanner.className = `status-banner ${type}`;
  }

  function hideStatus() {
    statusBanner.textContent = "";
    statusBanner.className = "status-banner hidden";
  }

  function parseInput() {
    const raw = jsonInput.value.trim();
    if (!raw) {
      showStatus("Please enter some JSON to process.", "error");
      return null;
    }
    try {
      return JSON.parse(raw);
    } catch (err) {
      showStatus(`Invalid JSON: ${err.message}`, "error");
      return null;
    }
  }

  formatBtn.addEventListener("click", () => {
    const parsed = parseInput();
    if (parsed === null) return;
    jsonInput.value = JSON.stringify(parsed, null, 2);
    showStatus("Valid JSON formatted successfully.", "success");
  });

  minifyBtn.addEventListener("click", () => {
    const parsed = parseInput();
    if (parsed === null) return;
    jsonInput.value = JSON.stringify(parsed);
    showStatus("Valid JSON minified successfully.", "success");
  });

  copyBtn.addEventListener("click", async () => {
    const text = jsonInput.value;
    if (!text.trim()) {
      showStatus("Nothing to copy.", "error");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showStatus("Copied to clipboard!", "success");
    } catch {
      jsonInput.select();
      document.execCommand("copy");
      showStatus("Copied to clipboard!", "success");
    }
  });

  clearBtn.addEventListener("click", () => {
    jsonInput.value = "";
    hideStatus();
    jsonInput.focus();
  });

  jsonInput.addEventListener("input", () => {
    if (!statusBanner.classList.contains("hidden")) {
      hideStatus();
    }
  });
})();
