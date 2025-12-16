document.addEventListener("DOMContentLoaded", () => {
  loadTestimonials();
});

function loadTestimonials() {
  const loader = document.getElementById("reviewLoader");
  const cardsWrapper = document.getElementById("reviewCards");

   
  if (!loader || !cardsWrapper) return;

   
  const reviews = [
    {
      name: "john",
      role: "Software Engineer",
      text: "This AI resume analyzer helped me pass ATS and land interviews within days.",
      rating: 5
    },
    {
      name: "jackson",
      role: "UI/UX Designer",
      text: "The feedback was accurate and easy to apply. Highly recommended!",
      rating: 5
    },
    {
      name: "xavier",
      role: "Data Analyst",
      text: "Job tracking feature kept everything organized. Loved the UI!",
      rating: 4
    },
    {
      name: "satya",
      role: "HR Manager",
      text: "Very useful platform for both recruiters and job seekers.",
      rating: 5
    }
  ];

   
  cardsWrapper.innerHTML = "";

  const allReviews = [...reviews, ...reviews];

  allReviews.forEach(review => {
    const card = document.createElement("div");
    card.className = "review-card";

    card.innerHTML = `
      <div class="review-header">
        <div class="review-avatar">
          ${review.name.charAt(0)}
        </div>
        <div class="review-info">
          <h4>${review.name}</h4>
          <p>${review.role}</p>
          <div class="review-stars">
            ${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}
          </div>
        </div>
      </div>
      <p>"${review.text}"</p>
    `;

    cardsWrapper.appendChild(card);
  });

  loader.style.display = "none";
  cardsWrapper.style.display = "flex";
}
