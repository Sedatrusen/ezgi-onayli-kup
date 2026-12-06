import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, PenLine, Star } from 'lucide-react';
import fallbackData from '../data/googleReviewsFallback.json';
import { SITE_CONFIG } from '../config/site';
import { isCompliantReview, normalizeReviewText } from '../utils/reviewCompliance';

export interface GoogleReviewItem {
  id: string;
  authorName: string;
  avatarUrl?: string | null;
  rating: number;
  text: string;
  publishedAt: string;
}

interface ReviewsState {
  rating: number;
  reviewsCount: number;
  writeAReviewUri: string;
  reviews: GoogleReviewItem[];
}

interface FeaturableApiResponse {
  success?: boolean;
  widget?: {
    reviews?: Array<{
      id: string;
      author?: { name?: string; avatarUrl?: string | null };
      rating?: { value?: number };
      originalText?: string | null;
      text?: string | null;
      publishedAt?: string;
    }>;
    gbpLocationSummary?: {
      rating?: number;
      reviewsCount?: number;
      writeAReviewUri?: string;
    };
  };
}

const MAX_PREVIEW_CHARS = 190;

function formatTurkishDate(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

const GoogleGIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.64v3h3.88c2.27-2.09 3.54-5.17 3.54-8.88z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.29A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.09c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

export const GoogleReviews: React.FC = () => {
  const [data, setData] = useState<ReviewsState>(() => ({
    rating: fallbackData.rating,
    reviewsCount: fallbackData.reviewsCount,
    writeAReviewUri: fallbackData.writeAReviewUri,
    reviews: fallbackData.reviews
      .map((r) => ({ ...r, text: normalizeReviewText(r.text) }))
      .filter((r) => isCompliantReview(r.text)),
  }));
  const [pageIndex, setPageIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const controller = new AbortController();

    async function fetchLiveReviews() {
      try {
        const res = await fetch(SITE_CONFIG.featurableApiUrl, {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const json = (await res.json()) as FeaturableApiResponse;
        const widget = json.widget;
        if (!widget?.reviews?.length) return;

        const parsed: GoogleReviewItem[] = widget.reviews
          .map((r) => ({
            id: r.id,
            authorName: r.author?.name?.trim() || 'Danışan',
            avatarUrl: r.author?.avatarUrl || null,
            rating: r.rating?.value || 5,
            // Prefer original Turkish text over Featurable's English auto-translation
            text: normalizeReviewText(r.originalText || r.text || ''),
            publishedAt: r.publishedAt || '',
          }))
          .filter((r) => isCompliantReview(r.text));

        if (parsed.length > 0) {
          setData({
            rating: widget.gbpLocationSummary?.rating ?? fallbackData.rating,
            reviewsCount: widget.gbpLocationSummary?.reviewsCount ?? parsed.length,
            writeAReviewUri:
              widget.gbpLocationSummary?.writeAReviewUri ?? fallbackData.writeAReviewUri,
            reviews: parsed,
          });
        }
      } catch {
        // Fallback snapshot already rendered; fail silently
      }
    }

    fetchLiveReviews();
    return () => controller.abort();
  }, []);

  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(data.reviews.length / perPage));
  const safePage = pageIndex % totalPages;
  const visibleReviews = data.reviews.slice(safePage * perPage, safePage * perPage + perPage);

  const handlePrev = () => setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  const handleNext = () => setPageIndex((prev) => (prev + 1) % totalPages);

  const toggleExpand = (id: string) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section className="section bg-cream-dark google-reviews-section" aria-label="Google Danışan Yorumları">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <div className="section-eyebrow">Google Değerlendirmeleri</div>
          <h2 className="section-title">
            Danışanlarımın <em>Yorumları</em>
          </h2>
          <p className="section-subtitle">
            Yalova kliniğimizde yüz yüze ve online beslenme danışmanlığı alan danışanlarımızın
            iletişim ve süreç deneyimine dair Google Haritalar yorumları.
          </p>
        </div>

        {/* Summary Bar */}
        <div className="greviews-summary reveal">
          <div className="greviews-summary__left">
            <div className="greviews-summary__brand">
              <GoogleGIcon size={26} />
              <span className="greviews-summary__score">{data.rating.toFixed(1)}</span>
            </div>
            <div className="greviews-summary__meta">
              <div className="greviews-stars" aria-label={`5 üzerinden ${data.rating.toFixed(1)} yıldız`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={17} fill="#E5A93B" color="#E5A93B" aria-hidden="true" />
                ))}
              </div>
              <p className="greviews-summary__count">
                <strong>{data.reviewsCount}</strong> Google yorumu · Yalova Kliniği
              </p>
            </div>
          </div>

          <div className="greviews-summary__actions">
            <a
              href={SITE_CONFIG.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary greviews-btn"
            >
              Tüm Yorumları Gör <ExternalLink size={15} />
            </a>
            <a
              href={data.writeAReviewUri}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary greviews-btn"
            >
              <PenLine size={15} /> Yorum Yaz
            </a>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="greviews-grid reveal">
          {visibleReviews.map((review) => {
            const isLong = review.text.length > MAX_PREVIEW_CHARS;
            const isExpanded = !!expandedIds[review.id];
            const displayText =
              isLong && !isExpanded
                ? `${review.text.slice(0, MAX_PREVIEW_CHARS).trimEnd()}…`
                : review.text;
            const showAvatar = !!review.avatarUrl && !failedAvatars[review.id];

            return (
              <article key={review.id} className="greview-card">
                <div className="greview-card__head">
                  <div className="greview-card__author">
                    {showAvatar ? (
                      <img
                        src={review.avatarUrl!}
                        alt={review.authorName}
                        className="greview-card__avatar"
                        width={42}
                        height={42}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedAvatars((prev) => ({ ...prev, [review.id]: true }))
                        }
                      />
                    ) : (
                      <div className="greview-card__avatar greview-card__avatar--initials" aria-hidden="true">
                        {getInitials(review.authorName)}
                      </div>
                    )}
                    <div>
                      <h3 className="greview-card__name">{review.authorName}</h3>
                      <span className="greview-card__date">
                        {formatTurkishDate(review.publishedAt)}
                      </span>
                    </div>
                  </div>
                  <GoogleGIcon size={18} />
                </div>

                <div className="greviews-stars greview-card__stars" aria-label={`5 üzerinden ${review.rating} yıldız`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#E5A93B" color="#E5A93B" aria-hidden="true" />
                  ))}
                </div>

                <p className="greview-card__text">“{displayText}”</p>

                {isLong && (
                  <button
                    type="button"
                    className="greview-card__toggle"
                    onClick={() => toggleExpand(review.id)}
                  >
                    {isExpanded ? 'Daha az göster' : 'Devamını oku'}
                  </button>
                )}
              </article>
            );
          })}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="greviews-controls reveal">
            <button
              type="button"
              onClick={handlePrev}
              className="greviews-nav-btn"
              aria-label="Önceki yorumlar"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="greviews-dots" role="tablist" aria-label="Yorum sayfaları">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === safePage}
                  aria-label={`Yorum sayfası ${idx + 1}`}
                  className={`greviews-dot${idx === safePage ? ' greviews-dot--active' : ''}`}
                  onClick={() => setPageIndex(idx)}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="greviews-nav-btn"
              aria-label="Sonraki yorumlar"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        .greviews-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-6);
          background: var(--color-white);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-xl);
          padding: var(--space-6) var(--space-8);
          box-shadow: var(--shadow-sm);
          margin-bottom: var(--space-8);
          flex-wrap: wrap;
        }

        .greviews-summary__left {
          display: flex;
          align-items: center;
          gap: var(--space-5);
        }

        .greviews-summary__brand {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .greviews-summary__score {
          font-family: var(--font-display);
          font-size: 2.75rem;
          font-weight: 600;
          line-height: 1;
          color: var(--color-text-dark);
        }

        .greviews-stars {
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }

        .greviews-summary__count {
          margin-top: 4px;
          font-size: var(--text-sm);
          color: var(--color-text-mid);
        }

        .greviews-summary__actions {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        .greviews-btn {
          padding: 0.7rem 1.25rem;
          font-size: var(--text-sm);
        }

        .greviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
          align-items: stretch;
        }

        .greview-card {
          background: var(--color-white);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition-normal), box-shadow var(--transition-normal);
        }

        .greview-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
        }

        .greview-card__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-3);
        }

        .greview-card__author {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          min-width: 0;
        }

        .greview-card__avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
          border: 1px solid var(--color-cream-border);
        }

        .greview-card__avatar--initials {
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(103, 130, 107, 0.14);
          color: var(--color-sage-dark);
          font-size: var(--text-sm);
          font-weight: 600;
        }

        .greview-card__name {
          font-family: var(--font-body);
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--color-text-dark);
          line-height: 1.3;
        }

        .greview-card__date {
          display: block;
          font-size: var(--text-xs);
          color: var(--color-text-light);
        }

        .greview-card__stars {
          margin-top: 2px;
        }

        .greview-card__text {
          font-size: var(--text-sm);
          line-height: 1.7;
          color: var(--color-text-mid);
          flex: 1;
        }

        .greview-card__toggle {
          align-self: flex-start;
          background: none;
          border: none;
          padding: 0;
          color: var(--color-sage-dark);
          font-size: var(--text-xs);
          font-weight: 600;
          cursor: pointer;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .greviews-controls {
          margin-top: var(--space-8);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-4);
        }

        .greviews-nav-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--color-cream-border);
          background: var(--color-white);
          color: var(--color-text-dark);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .greviews-nav-btn:hover {
          border-color: var(--color-sage);
          color: var(--color-sage-dark);
          box-shadow: var(--shadow-sm);
        }

        .greviews-dots {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .greviews-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          border: none;
          background: var(--color-cream-border);
          cursor: pointer;
          padding: 0;
          transition: all var(--transition-fast);
        }

        .greviews-dot--active {
          width: 24px;
          background: var(--color-sage-dark);
        }

        @media (max-width: 960px) {
          .greviews-grid {
            grid-template-columns: 1fr;
          }

          .greviews-summary {
            padding: var(--space-5);
          }

          .greviews-summary__actions {
            width: 100%;
          }

          .greviews-summary__actions .greviews-btn {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};
