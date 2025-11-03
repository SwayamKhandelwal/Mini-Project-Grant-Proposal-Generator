// Select DOM elements
const form = document.getElementById("proposalForm");
const resultDiv = document.getElementById("result");
const proposalText = document.getElementById("proposalText");
const loadingText = document.getElementById("loading");

// 🧠 Function: Format Gemini's plain text / markdown into styled HTML
function formatProposalText(text) {
  // Convert Markdown-style headers to HTML
  text = text.replace(
    /^### (.*$)/gim,
    '<h3 class="text-lg font-semibold text-blue-700 mt-4 mb-2">$1</h3>'
  );
  text = text.replace(
    /^## (.*$)/gim,
    '<h2 class="text-xl font-bold text-blue-800 mt-6 mb-3">$1</h2>'
  );
  text = text.replace(
    /^# (.*$)/gim,
    '<h1 class="text-2xl font-bold text-blue-900 mt-6 mb-3">$1</h1>'
  );

  // Convert numbered lists (1. item)
  text = text.replace(
    /^\d+\.\s+(.*$)/gim,
    '<li class="ml-6 list-decimal">$1</li>'
  );

  // Convert bullet lists (- item)
  text = text.replace(/^- (.*$)/gim, '<li class="ml-6 list-disc">$1</li>');

  // Convert bold text (**text**)
  text = text.replace(/\*\*(.*?)\*\*/gim, "<b>$1</b>");

  // Convert newlines to paragraphs and line breaks
  text = text.replace(/\n\s*\n/g, "</p><p>");
  text = text.replace(/\n/g, "<br>");

  // Wrap final output in a styled container
  return `<p class="leading-relaxed text-gray-800">${text}</p>`;
}

// 💾 Handle PDF download
const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {
  const element = document.getElementById("proposalText");

  // PDF options
  const options = {
    margin: 0.5,
    filename: "grant_proposal.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  html2pdf().from(element).set(options).save();
});

// 🧩 Function: Handle form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const summary = document.getElementById("summary").value.trim();
  const keywords = document
    .getElementById("keywords")
    .value.split(",")
    .map((k) => k.trim())
    .filter((k) => k !== "");
  const fundingAgency = document.getElementById("fundingAgency").value.trim();

  // Show loading state
  loadingText.classList.remove("hidden");
  resultDiv.classList.add("hidden");

  try {
    // 🚀 Send request to backend
    const response = await fetch(
      "http://localhost:5000/api/proposals/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, summary, keywords, fundingAgency }),
      }
    );

    const data = await response.json();

    // 🧠 Display result
    if (data.success && data.draft) {
      proposalText.innerHTML = formatProposalText(data.draft);
      resultDiv.classList.remove("hidden");

      downloadBtn.classList.remove("hidden");
    } else {
      proposalText.innerHTML =
        '<p class="text-red-600">❌ Failed to generate proposal. Please try again.</p>';
      resultDiv.classList.remove("hidden");
    }
  } catch (error) {
    console.error("Error connecting to backend:", error);
    proposalText.innerHTML =
      '<p class="text-red-600">⚠️ Unable to connect to server. Make sure backend is running.</p>';
    resultDiv.classList.remove("hidden");
  } finally {
    loadingText.classList.add("hidden");
  }
});
