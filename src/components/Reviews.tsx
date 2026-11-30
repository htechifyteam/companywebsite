import { COPY, REVIEWS, SHOW_PLACEHOLDERS } from "../config";

const reviews = REVIEWS.filter((review) => !review.isPlaceholder || SHOW_PLACEHOLDERS);
const realReviews = reviews.filter((review) => !review.isPlaceholder);

function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}

export function Reviews() {
  if (reviews.length === 0) return null;
  const average = realReviews.length > 0
    ? realReviews.reduce((sum, review) => sum + review.rating, 0) / realReviews.length
    : undefined;

  return (
    <section className="section">
      <div className="section-head">
        <span className="eyebrow">{COPY.sections.reviews.eyebrow}</span>
        <h2>{COPY.sections.reviews.title}</h2>
        <p className="sub">{COPY.sections.reviews.subtitle}</p>
      </div>
      {average !== undefined && (
        <div className="rating-summary" aria-label={`Average rating ${average.toFixed(1)} out of 5 based on ${realReviews.length} reviews`}>
          <strong>{average.toFixed(1)}</strong>
          <div><span className="stars" aria-label={`${average.toFixed(1)} out of 5 stars`}>★★★★★</span><span className="rating-count">{COPY.reviews.basedOn} {realReviews.length} {COPY.reviews.reviews}</span></div>
        </div>
      )}
      <div className="review-grid">
        {reviews.map((review) => (
          <article className="card review-card" key={review.id}>
            <div className="review-top"><span className={review.isPlaceholder ? "stars placeholder-stars" : "stars"} aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>{review.isPlaceholder && <span className="sample-badge">{COPY.reviews.placeholderBadge}</span>}</div>
            <blockquote>{review.text}</blockquote>
            <div className="review-person">
              <span className="avatar" aria-hidden="true">{initials(review.name)}</span>
              <span><b>{review.name}</b><small>{review.role}, {review.company} · {review.country}</small></span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
