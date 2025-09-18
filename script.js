const defaultFaqs = {
  Booking: [
    {
      question: "How do I book a reservation for a member?",
      answer:
        "Log into the internal system, search for the member profile, and use the 'Book Stay' option. Always confirm availability and member eligibility before finalizing.",
    },
  ],
  Cancellations: [
    {
      question: "What is the process for cancellation?",
      answer:
        "Cancellations must be done through the internal booking portal. Ensure you review the cancellation policy and inform the member of any applicable fees.",
    },
  ],
  "Member Services": [
    {
      question: "How do I handle member complaints?",
      answer:
        "Record the complaint in the CRM, acknowledge the issue, and escalate to the appropriate department if needed. Always follow up within 24 hours.",
    },
  ],
  Upgrades: [
    {
      question: "What if a member requests an upgrade?",
      answer:
        "Check upgrade availability in the system. If available, confirm eligibility (points, status, or promotions) before applying the upgrade.",
    },
  ],
};

let faqs = JSON.parse(localStorage.getItem("faqs")) || defaultFaqs;
let activeCategory = Object.keys(faqs)[0];

function saveFaqs() {
  localStorage.setItem("faqs", JSON.stringify(faqs));
}

function renderCategories() {
  const container = document.getElementById("category-list");
  container.innerHTML = "";
  Object.keys(faqs).forEach((cat) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");

    btn.textContent = cat;
    btn.onclick = () => {
      activeCategory = cat;
      document.getElementById("category-title").textContent = `${cat} FAQs`;
      renderFaqs();
    };

    li.appendChild(btn);
    container.appendChild(li);
  });
}

function renderFaqs() {
  const container = document.getElementById("faq-list");
  container.innerHTML = "";
  const search = document.getElementById("search").value.toLowerCase();

  faqs[activeCategory]
    .filter(f => f.question.toLowerCase().includes(search) || f.answer.toLowerCase().includes(search))
    .forEach((item, idx) => {
      const faqEl = document.createElement("div");
      faqEl.className = "faq-item";

      // Question
      const q = document.createElement("div");
      q.className = "faq-question";
      q.textContent = item.question;
      q.onclick = () => {
        const ans = q.nextElementSibling;
        ans.style.display = ans.style.display === "block" ? "none" : "block";
      };

      // Answer
      const a = document.createElement("div");
      a.className = "faq-answer";
      a.textContent = item.answer;

      faqEl.appendChild(q);
      faqEl.appendChild(a);

      // ✅ Admin controls (Delete button)
      if (!document.getElementById("admin-panel").classList.contains("hidden")) {
        const adminBtns = document.createElement("div");
        adminBtns.className = "admin-faq-buttons";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = (e) => {
          e.stopPropagation(); // prevent toggle
          if (confirm("Delete this FAQ?")) {
            faqs[activeCategory].splice(idx, 1);
            saveFaqs();
            renderFaqs();
          }
        };

        adminBtns.appendChild(deleteBtn);
        faqEl.appendChild(adminBtns);
      }

      container.appendChild(faqEl);
    });
}


function unlockAdmin() {
  if (document.getElementById("admin-pin").value === "1234") {
    document.getElementById("admin-panel").classList.remove("hidden");
    renderFaqs(); // ✅ refresh FAQs to show delete buttons
  } else {
    alert("Incorrect PIN");
  }
}

function lockAdmin() {
  document.getElementById("admin-panel").classList.add("hidden");
  document.getElementById("admin-pin").value = ""; // clear PIN for security
  renderFaqs(); // ✅ re-render without delete buttons
}


function addFaq() {
  const q = document.getElementById("new-question").value.trim();
  const a = document.getElementById("new-answer").value.trim();
  if (q && a) {
    faqs[activeCategory].push({ question: q, answer: a });
    document.getElementById("new-question").value = "";
    document.getElementById("new-answer").value = "";
    saveFaqs();
    renderFaqs();
  }
}

function addCategory() {
  const c = document.getElementById("new-category").value.trim();
  if (c && !faqs[c]) {
    faqs[c] = [];
    activeCategory = c;
    document.getElementById("new-category").value = "";
    saveFaqs();
    renderCategories();
    document.getElementById("category-title").textContent = `${c} FAQs`;
    renderFaqs();
  }
}

function deleteCategory() {
  if (confirm(`Are you sure you want to delete the category "${activeCategory}"?`)) {
    delete faqs[activeCategory];
    const keys = Object.keys(faqs);
    activeCategory = keys.length ? keys[0] : null;

    saveFaqs();
    renderCategories();

    if (activeCategory) {
      document.getElementById("category-title").textContent = `${activeCategory} FAQs`;
      renderFaqs();
    } else {
      document.getElementById("category-title").textContent = "No Categories";
      document.getElementById("faq-list").innerHTML = "";
    }
  }
}


function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// Initialization
renderCategories();
document.getElementById("category-title").textContent = `${activeCategory} FAQs`;
renderFaqs();
