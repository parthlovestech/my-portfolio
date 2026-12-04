export default function DevkotaQuote() {
  return (
    <section
      className="literary-section"
      aria-label="A quote by Laxmi Prasad Devkota"
    >
      <figure className="literary-quote">

        <svg
          className="literary-illustration"
          viewBox="0 0 280 125"
          fill="none"
          aria-hidden="true"
        >
          {/* Moon */}
          <circle
            cx="184"
            cy="28"
            r="18"
            className="literary-moon"
          />

          {/* Mountain ridges */}
          <g
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 110 L55 70 L78 89 L128 31 L159 66 L176 51 L240 110" />

            <path d="M78 89 L105 71 L128 31 L135 66 L151 81" />

            <path d="M128 31 L118 65 L107 79 L113 94" />

            <path d="M159 66 L176 51 L185 79 L201 91" />

            <path d="M35 110 L74 94 L96 110" />

            <path d="M118 110 L151 90 L182 110" />

            <path
              d="M0 115 Q140 109 280 115"
              opacity="0.4"
            />
          </g>

          {/* Small celestial details */}
          <circle
            cx="84"
            cy="24"
            r="1.5"
            fill="var(--terracotta)"
          />

          <circle
            cx="233"
            cy="51"
            r="1.1"
            fill="var(--terracotta)"
          />
        </svg>

        <blockquote>
          <p className="quote-nepali" lang="ne">
            उद्देश्य के लिनु? उडी छुनु चन्द्र एक।
          </p>

          <p className="quote-english">
            “What should one's goal be? To fly high
            and touch the moon itself.”
          </p>
        </blockquote>

        <figcaption className="quote-author">
          <span>— Laxmi Prasad Devkota</span>

          <span lang="ne">
            लक्ष्मीप्रसाद देवकोटा
          </span>
        </figcaption>

      </figure>
    </section>
  );
}