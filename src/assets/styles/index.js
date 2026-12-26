import styled from 'styled-components';
export const HeroContainer = styled.section`
  position: relative;
  overflow: hidden;
  padding: 3.5rem 0 3rem;
  background:
    radial-gradient(900px 480px at 6% -10%, var(--purple-100) 0%, transparent 60%),
    radial-gradient(700px 420px at 100% 0%, var(--accent-100) 0%, transparent 55%),
    var(--cream);

  /* ---------- Decorative background ---------- */
  .hero-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    animation: hero-float 14s ease-in-out infinite;
  }

  .blob-purple {
    width: 360px;
    height: 360px;
    top: -90px;
    left: -110px;
    background: var(--purple-200);
    opacity: 0.6;
  }

  .blob-accent {
    width: 300px;
    height: 300px;
    right: 6%;
    bottom: -130px;
    background: var(--accent-300);
    opacity: 0.5;
    animation-delay: -6s;
  }

  .ring {
    position: absolute;
    top: -130px;
    right: -120px;
    width: 340px;
    height: 340px;
    border-radius: 50%;
    border: 64px solid var(--purple-700);
    opacity: 0.9;
    animation: hero-pulse 9s ease-in-out infinite;
  }

  .dot {
    position: absolute;
    left: 7%;
    bottom: 2.5rem;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--teal-500);
    animation: hero-float 8s ease-in-out infinite;
  }

  /* ---------- Layout ---------- */
  .hero-inner {
    position: relative;
    z-index: 1;
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 4rem;
  }

  .hero-content {
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 3rem;
    align-items: center;
  }

  /* ---------- Text ---------- */
  .hero-text > * {
    animation: hero-rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }
  .hero-text > *:nth-child(1) { animation-delay: 0.05s; }
  .hero-text > *:nth-child(2) { animation-delay: 0.15s; }
  .hero-text > *:nth-child(3) { animation-delay: 0.25s; }
  .hero-text > *:nth-child(4) { animation-delay: 0.35s; }
  .hero-text > *:nth-child(5) { animation-delay: 0.45s; }
  .hero-text > *:nth-child(6) { animation-delay: 0.55s; }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 0.6rem;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent-600);

    &::before {
      content: '';
      width: 28px;
      height: 3px;
      border-radius: 3px;
      background: var(--teal-500);
    }
  }

  h1 {
    font-size: clamp(2.6rem, 6.5vw, 4.4rem);
    font-weight: 600;
    letter-spacing: -0.02em;
    margin-bottom: 1rem;
    color: var(--purple-900);
  }

  .gradient-text {
    background: linear-gradient(90deg, var(--purple-700) 10%, var(--teal-500) 95%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
  }

  .tagline {
    max-width: 34rem;
    font-size: clamp(1.1rem, 2.2vw, 1.35rem);
    line-height: 1.5;
    color: var(--ink);
  }

  /* ---------- Buttons ---------- */
  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin: 1.6rem 0 1.4rem;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1.4rem;
    border-radius: 999px;
    font-size: 0.95rem;
    font-weight: 600;
    border: 2px solid transparent;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease,
      color 0.2s ease, border-color 0.2s ease;

    span {
      display: inline-block;
      transition: transform 0.2s ease;
    }

    &:hover span {
      transform: translateX(4px);
    }
  }

  .btn-primary {
    background: var(--purple-700);
    color: var(--white);
    box-shadow: 0 10px 22px -10px rgba(75, 29, 122, 0.7);

    &:hover {
      background: var(--accent-600);
      transform: translateY(-2px);
      box-shadow: 0 14px 24px -10px rgba(109, 40, 217, 0.7);
    }
  }

  .btn-ghost {
    color: var(--purple-700);
    border-color: var(--purple-700);

    &:hover {
      background: var(--purple-700);
      color: var(--white);
      transform: translateY(-2px);
    }
  }

  /* ---------- Social links ---------- */
  .social-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.6rem;

    a {
      padding: 0.35rem 0.85rem;
      border-radius: 999px;
      border: 1px solid var(--line);
      background: rgba(255, 255, 255, 0.75);
      color: var(--purple-700);
      font-size: 0.88rem;
      font-weight: 500;
      transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;

      &:hover {
        background: var(--accent-100);
        border-color: var(--accent-500);
        transform: translateY(-2px);
      }
    }
  }

  /* ---------- Bio ---------- */
  .bio {
    max-width: 38rem;

    p {
      margin-bottom: 1rem;
      font-size: 1rem;
      line-height: 1.7;
      color: var(--ink);

      &:last-child {
        margin-bottom: 0;
      }
    }

    a {
      color: var(--purple-700);
      font-weight: 500;
      text-decoration: underline;
      text-decoration-color: var(--accent-500);
      text-decoration-thickness: 2px;
      text-underline-offset: 3px;
      transition: color 0.2s ease;

      &:hover {
        color: var(--accent-600);
      }
    }
  }

  /* ---------- Photo (cut-out that pops out of a card) ---------- */
  .hero-image {
    display: flex;
    justify-content: center;
  }

  .photo-frame {
    position: relative;
    width: 320px;
    height: 328px;
    animation: hero-pop 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s both;

    /* outline offset behind the card */
    &::before {
      content: '';
      position: absolute;
      left: 16px;
      right: -16px;
      bottom: -16px;
      height: 270px;
      border-radius: 28px;
      border: 2px solid var(--accent-300);
    }
  }

  .photo-card {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 270px;
    border-radius: 28px;
    background:
      radial-gradient(220px 160px at 80% 15%, rgba(196, 181, 253, 0.55), transparent 70%),
      linear-gradient(155deg, var(--purple-900) 0%, var(--purple-700) 45%, var(--accent-500) 100%);
    box-shadow: var(--shadow-md);
  }

  .photo-frame img {
    position: absolute;
    left: 0;
    bottom: 0;
    z-index: 2;
    width: 100%;
    height: auto;
    /* let the head go above the card, but keep the bottom inside its rounded corners */
    clip-path: inset(-60px 0 0 0 round 0 0 28px 28px);
  }

  .deco {
    position: absolute;
    z-index: 3;
    border-radius: 50%;
    pointer-events: none;
  }

  .deco-a {
    top: 40px;
    right: -14px;
    width: 26px;
    height: 26px;
    background: var(--accent-300);
    animation: hero-float 7s ease-in-out infinite;
  }

  .deco-b {
    bottom: 70px;
    left: -18px;
    width: 38px;
    height: 38px;
    border: 4px solid var(--accent-500);
    animation: hero-float 9s ease-in-out infinite reverse;
  }

  /* ---------- "Right now" cards ---------- */
  .now-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin-top: 2.75rem;
  }

  .now-card {
    display: block;
    padding: 1rem 1.2rem;
    border-radius: var(--radius);
    border: 1px solid var(--line);
    border-left: 4px solid var(--purple-700);
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(8px);
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    animation: hero-rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) 0.7s both;

    &:nth-child(2) {
      border-left-color: var(--accent-500);
      animation-delay: 0.85s;
    }

    p {
      font-size: 0.95rem;
      line-height: 1.5;
      color: var(--ink);
    }

    strong {
      color: var(--purple-900);
    }
  }

  .now-label {
    display: block;
    margin-bottom: 0.25rem;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent-600);
  }

  .now-link:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
    border-color: var(--accent-500);
  }

  /* ---------- Phones ---------- */
  @media (max-width: 768px) {
    padding: 2rem 0 2rem;

    .ring {
      width: 220px;
      height: 220px;
      border-width: 44px;
      top: -90px;
      right: -90px;
    }

    .hero-inner {
      padding: 0 1.25rem;
    }

    .hero-content {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .hero-image {
      order: -1;
    }

    .photo-frame {
      width: 260px;
      height: 267px;

      &::before {
        height: 220px;
      }
    }

    .photo-card {
      height: 220px;
    }

    .btn {
      padding: 0.75rem 1.1rem;
      font-size: 0.9rem;
    }

    .now-grid {
      grid-template-columns: 1fr;
      margin-top: 2rem;
    }
  }
`;
export const NewsSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }

  .news-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-bottom: 1rem;

    button {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.45rem 1rem;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: var(--white);
      color: var(--purple-700);
      font-size: 0.9rem;
      font-weight: 500;
      transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;

      span {
        font-size: 0.72rem;
        font-weight: 700;
        opacity: 0.7;
      }

      &:hover {
        background: var(--purple-50);
        border-color: var(--accent-300);
      }

      &.active {
        background: var(--purple-700);
        border-color: var(--purple-700);
        color: var(--white);
      }
    }
  }

  .news-year {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 1.75rem 0 1rem;
    font-size: 1.6rem;
    font-weight: 600;
    color: var(--accent-600);

    &::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--line);
    }
  }

  .news-list {
    position: relative;
    margin: 0 0 0 6px;
    padding: 0 0 0 1.5rem;
    list-style: none;
    border-left: 2px solid var(--purple-100);

    /* The coloured line that draws itself as you scroll (--progress is set from news.jsx) */
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: -2px;
      width: 2px;
      height: calc(var(--progress, 1) * 100%);
      border-radius: 2px;
      background: linear-gradient(180deg, var(--purple-700), var(--teal-500));
      pointer-events: none;
    }
  }

  .news-item {
    position: relative;
    padding-bottom: 1.5rem;

    &:last-child {
      padding-bottom: 0.5rem;
    }

    /* timeline dot */
    &::before {
      content: '';
      position: absolute;
      left: -31px;
      top: 0.3rem;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--white);
      border: 2px solid var(--accent-500);
      transition: background 0.2s ease, transform 0.2s ease;
    }

    /* dots fill in once the drawn line reaches them */
    &.lit::before {
      background: var(--teal-500);
      border-color: var(--teal-500);
    }

    &:hover::before {
      background: var(--teal-500);
      transform: scale(1.25);
    }

    &.enter {
      animation: hero-rise 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
    }
  }

  .news-meta {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.35rem;
  }

  .news-date {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--purple-900);
  }

  .news-cat {
    padding: 0.1rem 0.6rem;
    border: 1px solid transparent;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .cat-paper {
    background: var(--purple-700);
    color: var(--white);
  }

  .cat-talk {
    background: var(--accent-100);
    color: var(--accent-600);
  }

  .cat-award {
    background: var(--purple-900);
    color: var(--accent-300);
  }

  .cat-role {
    background: var(--purple-50);
    border-color: var(--line);
    color: var(--purple-700);
  }

  .cat-community {
    background: var(--white);
    border-color: var(--accent-300);
    color: var(--accent-600);
  }

  .news-text {
    font-size: 0.98rem;
    line-height: 1.65;
    color: var(--ink);

    a {
      color: var(--purple-700);
      text-decoration: underline;
      text-decoration-color: var(--accent-300);
      text-decoration-thickness: 2px;
      text-underline-offset: 3px;
      transition: color 0.2s ease, text-decoration-color 0.2s ease;

      &:hover {
        color: var(--accent-600);
        text-decoration-color: var(--accent-500);
      }
    }
  }
`;
export const PapersSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }

  .paper-item {
    position: relative;
    display: flex;
    gap: 1.5rem;
    margin-bottom: 1.25rem;
    padding: 1.4rem 1.6rem 1.4rem 1.9rem;
    background: var(--white);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 5px;
      background: linear-gradient(180deg, var(--purple-700), var(--accent-500));
    }

    &:last-child {
      margin-bottom: 0;
    }

    &:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
      border-color: var(--accent-300);
    }
  }

  .paper-year {
    flex-shrink: 0;
    min-width: 64px;
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--accent-600);
  }

  .paper-content {
    flex: 1;
    min-width: 0;
  }

  .paper-title {
    margin-bottom: 0.55rem;
    font-size: 1.15rem;
    font-weight: 600;
    line-height: 1.35;
    color: var(--purple-900);
  }

  .paper-authors {
    margin-bottom: 0.35rem;
    font-size: 0.92rem;
    color: var(--muted);

    strong {
      color: var(--purple-900);
    }
  }

  .paper-venue {
    margin-bottom: 0.7rem;
    font-size: 0.92rem;
    font-weight: 600;
    color: var(--purple-700);
  }

  .paper-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 0.9rem;
  }

  .chip {
    padding: 0.2rem 0.75rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    border: 1px solid transparent;
  }

  .chip-accepted {
    background: var(--accent-100);
    color: var(--accent-600);
  }

  .chip-published {
    background: var(--purple-700);
    color: var(--white);
  }

  .chip-type {
    background: var(--purple-50);
    color: var(--purple-700);
    border-color: var(--line);
  }

  .paper-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .paper-link {
    padding: 0.35rem 0.95rem;
    border: 1px solid var(--purple-700);
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--purple-700);
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;

    &::after {
      content: ' ↗';
    }

    &:hover {
      background: var(--purple-700);
      color: var(--white);
      transform: translateY(-1px);
    }
  }

  @media (max-width: 768px) {
    .paper-item {
      flex-direction: column;
      gap: 0.4rem;
      padding: 1.1rem 1.1rem 1.1rem 1.5rem;
    }

    .paper-year {
      min-width: 0;
      font-size: 1.25rem;
    }

    .paper-title {
      font-size: 1.05rem;
    }
  }
`;

export const BlogSection = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 2.5rem 4rem 3rem;
  min-height: 100vh;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem 2rem;
  }

  .blog-header {
    margin-bottom: 2.5rem;
    text-align: center;

    h1 {
      margin-bottom: 0.75rem;
      font-size: clamp(2.6rem, 6vw, 3.6rem);
      font-weight: 600;
      letter-spacing: -0.02em;
      color: var(--purple-900);
    }

    p {
      max-width: 600px;
      margin: 0 auto;
      font-size: 1.1rem;
      color: var(--muted);
    }

    .blog-eyebrow {
      margin-bottom: 0.5rem;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--teal-700);
    }
  }

  .blog-count {
    display: inline-block;
    margin-top: 1.1rem;
    padding: 0.25rem 0.9rem;
    border-radius: 999px;
    background: var(--teal-100);
    color: var(--teal-800);
    font-size: 0.82rem;
    font-weight: 700;
  }

  /* ---------- Featured (latest) post ---------- */
  .blog-featured {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: 22px;
    background: var(--white);
    box-shadow: var(--shadow-md);

    @media (max-width: 800px) {
      grid-template-columns: 1fr;
    }
  }

  .featured-image {
    position: relative;
    min-height: 280px;
    background: var(--purple-900);

    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .featured-body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 2.2rem 2.2rem 2rem;

    @media (max-width: 768px) {
      padding: 1.5rem 1.25rem 1.4rem;
    }
  }

  .featured-badge {
    margin-bottom: 1rem;
    padding: 0.2rem 0.8rem;
    border-radius: 999px;
    background: var(--purple-900);
    color: var(--teal-300);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .featured-title {
    margin-bottom: 0.9rem;
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.25;
    color: var(--purple-900);
  }

  .featured-excerpt {
    margin-bottom: 1.4rem;
    line-height: 1.65;
    color: var(--muted);
  }

  .blog-subheading {
    margin: 3rem 0 1.25rem;
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--purple-900);
  }

  /* ---------- Other posts ---------- */
  .blog-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
    gap: 1.5rem;
  }

  .blog-card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--white);
    border: 1px solid var(--line);
    border-radius: 18px;
    box-shadow: var(--shadow-sm);
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
      border-color: var(--accent-300);

      .blog-image img {
        transform: scale(1.05);
      }
    }
  }

  .blog-image {
    position: relative;
    height: 170px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
  }

  .publication-badge {
    position: absolute;
    top: 0.9rem;
    right: 0.9rem;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    background: rgba(43, 15, 77, 0.78);
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
    color: var(--white);
    font-size: 0.8rem;
    font-weight: 600;
  }

  .blog-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 1.3rem 1.4rem 1.4rem;
  }

  .blog-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
    margin-bottom: 0.8rem;
    font-size: 0.85rem;
  }

  .blog-date {
    font-weight: 700;
    color: var(--teal-700);
  }

  .blog-read-time {
    color: var(--muted);
  }

  .blog-title {
    display: -webkit-box;
    margin-bottom: 0.7rem;
    overflow: hidden;
    font-size: 1.15rem;
    font-weight: 600;
    line-height: 1.35;
    color: var(--purple-900);
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }

  .blog-excerpt {
    display: -webkit-box;
    margin-bottom: 1.1rem;
    overflow: hidden;
    font-size: 0.93rem;
    line-height: 1.6;
    color: var(--muted);
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }

  .blog-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: auto;
    margin-bottom: 0.9rem;
  }

  .blog-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.45rem 1.1rem;
    border: 2px solid var(--purple-700);
    border-radius: 999px;
    background: var(--purple-700);
    color: var(--white);
    font-size: 0.88rem;
    font-weight: 600;
    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

    span {
      transition: transform 0.2s ease;
    }

    &:hover {
      background: var(--accent-600);
      border-color: var(--accent-600);
      transform: translateY(-2px);

      span {
        transform: translateX(3px);
      }
    }
  }

  .blog-author {
    font-size: 0.85rem;
    color: var(--muted);
  }

  .featured-body .blog-links {
    margin-top: 0;
  }
`;

export const WritingSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }

  .writing-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }
  }

  .writing-card {
    display: flex;
    flex-direction: column;
    padding: 1.4rem 1.4rem 1.3rem;
    border: 1px solid var(--line);
    border-top: 4px solid var(--teal-500);
    border-radius: var(--radius);
    background: var(--white);
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
      border-color: var(--accent-300);
      border-top-color: var(--teal-500);
    }

    h3 {
      display: -webkit-box;
      margin-bottom: 0.6rem;
      overflow: hidden;
      font-size: 1.1rem;
      line-height: 1.35;
      color: var(--purple-900);
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
    }

    p {
      display: -webkit-box;
      margin-bottom: 1rem;
      overflow: hidden;
      font-size: 0.92rem;
      line-height: 1.6;
      color: var(--muted);
      -webkit-line-clamp: 4;
      -webkit-box-orient: vertical;
    }

    a {
      margin-top: auto;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--purple-700);

      &:hover {
        color: var(--accent-600);
      }
    }
  }

  .writing-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 0.9rem;
    margin-bottom: 0.7rem;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .writing-date {
    font-weight: 700;
    color: var(--teal-700);
  }
`;

export const ExperienceSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }

  .experience-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
    gap: 1.5rem;
  }

  .experience-card {
    position: relative;
    padding: 1.7rem 1.6rem 1.5rem;
    background: var(--white);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--purple-700), var(--accent-500));
    }

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
      border-color: var(--accent-300);
    }
  }

  .badge-now {
    position: absolute;
    top: 1.1rem;
    right: 1.1rem;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.2rem 0.65rem;
    border-radius: 999px;
    background: var(--accent-100);
    color: var(--accent-600);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    &::before {
      content: '';
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--teal-500);
      animation: hero-pulse 2s ease-in-out infinite;
    }
  }

  .role {
    margin-bottom: 0.5rem;
    padding-right: 5.5rem;
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--purple-900);
  }

  .company {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--purple-700);

    .company-logo {
      width: 30px;
      height: 30px;
      flex-shrink: 0;
      border-radius: 4px;
      object-fit: contain;
    }
  }

  .duration {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    margin-bottom: 1rem;
    font-size: 0.82rem;
    color: var(--muted);

    &::before {
      content: '';
      width: 8px;
      height: 8px;
      flex-shrink: 0;
      border-radius: 50%;
      background: var(--accent-500);
      box-shadow: 0 0 0 3px var(--accent-100);
    }
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1rem;

    span {
      padding: 0.25rem 0.8rem;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: var(--purple-50);
      color: var(--purple-700);
      font-size: 0.78rem;
      font-weight: 500;
      transition: background 0.2s ease, color 0.2s ease;

      &:hover {
        background: var(--purple-700);
        color: var(--white);
      }
    }
  }

  .description {
    margin-bottom: 1rem;
    font-size: 0.92rem;
    line-height: 1.6;
    color: var(--ink);
  }

  .achievements {
    margin: 0;
    padding: 0;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 0.55rem;
      padding-left: 1.3rem;
      font-size: 0.88rem;
      line-height: 1.6;
      color: var(--ink);

      &::before {
        content: '→';
        position: absolute;
        left: 0;
        font-weight: 700;
        color: var(--accent-600);
      }
    }
  }

  .links {
    display: flex;
    gap: 1rem;
    margin-top: 1.25rem;

    a {
      position: relative;
      padding: 0.5rem 0;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--purple-700);

      &::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0.25rem;
        width: 0;
        height: 2px;
        background: var(--accent-500);
        transition: width 0.2s ease;
      }

      &:hover::after {
        width: 100%;
      }
    }
  }

  @media (max-width: 768px) {
    .experience-card {
      padding: 1.5rem 1.1rem 1.1rem;
    }
  }
`;

export const ProjectsSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }

  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-bottom: 2rem;

    button {
      padding: 0.45rem 1.1rem;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: var(--white);
      color: var(--purple-700);
      font-size: 0.9rem;
      font-weight: 500;
      transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;

      &:hover {
        background: var(--purple-50);
        border-color: var(--accent-300);
      }

      &.active {
        background: var(--purple-700);
        border-color: var(--purple-700);
        color: var(--white);
      }
    }
  }

    .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));
    gap: 1.5rem;
  }

  .project-card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--white);
    border: 1px solid var(--line);
    border-radius: 18px;
    box-shadow: var(--shadow-sm);
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;

    &:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-md);
      border-color: var(--accent-300);
    }
  }

  /* Coloured header band: each card gets its own tone */
  .project-top {
    position: relative;
    overflow: hidden;
    padding: 1.4rem 1.5rem 1.35rem;
    color: var(--white);
    background: linear-gradient(135deg, var(--purple-900), var(--purple-700));

    &::after {
      content: '';
      position: absolute;
      top: -50px;
      right: -50px;
      width: 150px;
      height: 150px;
      border-radius: 50%;
      border: 26px solid rgba(255, 255, 255, 0.08);
    }

    h3 {
      position: relative;
      z-index: 1;
      margin-top: 1.9rem;
      font-size: 1.6rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: var(--white);
    }
  }

  .tone-1 .project-top {
    background: linear-gradient(135deg, var(--purple-800), var(--accent-600));
  }

  .tone-2 .project-top {
    background: linear-gradient(135deg, var(--teal-800), var(--teal-700) 60%, var(--purple-700) 140%);
  }

  .project-category {
    position: relative;
    z-index: 1;
    display: inline-block;
    padding: 0.2rem 0.75rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.16);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .project-number {
    position: absolute;
    top: 0.6rem;
    right: 1.2rem;
    z-index: 1;
    font-family: var(--font-display);
    font-size: 2.6rem;
    font-weight: 600;
    line-height: 1;
    color: rgba(255, 255, 255, 0.28);
  }

  .project-subtitle {
    position: relative;
    z-index: 1;
    margin-top: 0.35rem;
    font-size: 0.92rem;
    line-height: 1.45;
    color: rgba(255, 255, 255, 0.88);
  }

  .project-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 1.4rem 1.5rem 1.5rem;

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;

      span {
        padding: 0.2rem 0.8rem;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: var(--purple-50);
        color: var(--purple-700);
        font-size: 0.78rem;
        font-weight: 500;
      }
    }

    .project-description {
      margin-bottom: 1rem;
      font-size: 0.95rem;
      line-height: 1.6;
      color: var(--muted);
    }

    .highlights {
      margin-bottom: 1.3rem;
      list-style: none;
    }

    .highlight-item {
      display: flex;
      align-items: flex-start;
      gap: 0.6rem;
      margin-bottom: 0.45rem;
      font-size: 0.9rem;
      line-height: 1.5;
      color: var(--ink);
    }

    .highlight-icon {
      color: var(--teal-500);
    }
  }

  .project-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: auto;
  }

  .project-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 1.1rem;
    border: 2px solid var(--purple-700);
    border-radius: 999px;
    font-size: 0.88rem;
    font-weight: 600;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

    &:hover {
      transform: translateY(-2px);
    }
  }

  .project-btn-solid {
    background: var(--purple-700);
    color: var(--white);

    &:hover {
      background: var(--accent-600);
      border-color: var(--accent-600);
    }
  }

  .project-btn-ghost {
    background: transparent;
    border-color: var(--teal-700);
    color: var(--teal-700);

    &:hover {
      background: var(--teal-700);
      color: var(--white);
    }
  }

  @media (max-width: 768px) {
    .project-content {
      padding: 1.25rem;
    }
  }
`;

export const SpeakingSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }

  .speaking-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  .speaking-card {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    padding: 1.4rem 1.5rem;
    background: var(--white);
    border: 1px solid var(--line);
    border-top: 4px solid var(--purple-700);
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    &:nth-child(even) {
      border-top-color: var(--accent-500);
    }

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
      border-color: var(--accent-300);
    }
  }

  .speaking-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .speaking-type {
    padding: 0.2rem 0.75rem;
    border-radius: 999px;
    background: var(--accent-100);
    color: var(--accent-600);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .speaking-when {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--muted);
  }

  .speaking-card h3 {
    font-size: 1.15rem;
    line-height: 1.35;
    color: var(--purple-900);
  }

  .speaking-event {
    font-size: 0.92rem;
    font-weight: 600;
    color: var(--purple-700);
  }
  .speaking-note {
    font-size: 0.88rem;
    color: var(--muted);
  }

  .speaking-card.enter {
    animation: hero-rise 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  }

  .speaking-link {
    margin-top: auto;
    padding-top: 0.4rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--purple-700);

    span {
      display: inline-block;
      transition: transform 0.2s ease;
    }

    &:hover {
      color: var(--accent-600);

      span {
        transform: translateX(4px);
      }
    }
  }
`;

export const RecognitionSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
    }
  }

  .stat-card {
    position: relative;
    overflow: hidden;
    padding: 1.4rem 1.25rem;
    border-radius: var(--radius);
    background: linear-gradient(155deg, var(--purple-900), var(--purple-700));
    box-shadow: var(--shadow-md);
    color: var(--white);
    transition: transform 0.25s ease;

    &::after {
      content: '';
      position: absolute;
      top: -40px;
      right: -40px;
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(45, 212, 191, 0.38), transparent 70%);
    }

    &:hover {
      transform: translateY(-4px);
    }
  }

  .stat-value {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.7rem);
    font-weight: 600;
    line-height: 1.1;
    color: var(--white);
  }

  .stat-label {
    margin-top: 0.4rem;
    font-size: 0.95rem;
    font-weight: 600;
    line-height: 1.35;
    color: var(--white);
  }

  .stat-note {
    margin-top: 0.4rem;
    font-size: 0.8rem;
    line-height: 1.45;
    color: var(--purple-200);
  }

  .sub-heading {
    margin: 2.5rem 0 1rem;
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--purple-900);
  }

  .award-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  .award-card {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: 1.2rem 1.35rem;
    border: 1px solid var(--line);
    border-left: 4px solid var(--teal-500);
    border-radius: var(--radius);
    background: var(--white);
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    &:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
      border-color: var(--accent-300);
      border-left-color: var(--teal-500);
    }

    h3 {
      font-size: 1.05rem;
      line-height: 1.35;
      color: var(--purple-900);
    }

    p {
      font-size: 0.9rem;
      line-height: 1.55;
      color: var(--muted);
    }

    a {
      margin-top: auto;
      padding-top: 0.2rem;
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--purple-700);

      &:hover {
        color: var(--accent-600);
      }
    }
  }

  .award-when {
    align-self: flex-start;
    padding: 0.15rem 0.65rem;
    border-radius: 999px;
    background: var(--teal-100);
    color: var(--teal-800);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .feature-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    padding: 1.6rem 1.75rem;
    border: 1px solid var(--accent-300);
    border-radius: var(--radius);
    background: linear-gradient(120deg, var(--purple-50), var(--accent-100));
    box-shadow: var(--shadow-sm);

    h3 {
      margin: 0.5rem 0 0.4rem;
      font-size: 1.2rem;
      color: var(--purple-900);
    }

    p {
      max-width: 34rem;
      font-size: 0.95rem;
      line-height: 1.6;
      color: var(--ink);
    }

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: flex-start;
      padding: 1.3rem 1.2rem;
    }
  }

  .feature-links {
    display: flex;
    flex-shrink: 0;
    flex-direction: column;
    gap: 0.6rem;

    @media (max-width: 768px) {
      flex-direction: row;
      flex-wrap: wrap;
    }
  }

  .feature-button {
    padding: 0.55rem 1.2rem;
    border: 2px solid var(--purple-700);
    border-radius: 999px;
    background: var(--purple-700);
    color: var(--white);
    font-size: 0.9rem;
    font-weight: 600;
    text-align: center;
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;

    &:hover {
      background: var(--accent-600);
      border-color: var(--accent-600);
      transform: translateY(-2px);
    }
  }

  .feature-button-ghost {
    background: transparent;
    color: var(--purple-700);

    &:hover {
      background: var(--purple-700);
      border-color: var(--purple-700);
      color: var(--white);
    }
  }
`;

export const CommunitySection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }

  .community-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  .community-card {
    padding: 1.5rem 1.5rem 1.3rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--white);
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
      border-color: var(--accent-300);
    }

    h3 {
      margin: 0.55rem 0 0.9rem;
      font-size: 1.15rem;
      line-height: 1.3;
      color: var(--purple-900);
    }

    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      position: relative;
      margin-bottom: 0.5rem;
      padding-left: 1.3rem;
      font-size: 0.9rem;
      line-height: 1.55;
      color: var(--ink);

      &::before {
        content: '';
        position: absolute;
        left: 0.1rem;
        top: 0.55rem;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--teal-500);
      }
    }
  }

  .community-role {
    display: inline-block;
    padding: 0.15rem 0.7rem;
    border-radius: 999px;
    background: var(--purple-100);
    color: var(--purple-700);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
`;

export const ContactSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 4rem 3rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem 2rem;
  }

  .contact-card {
    position: relative;
    overflow: hidden;
    padding: 3rem 3rem 2.5rem;
    border-radius: 28px;
    background: linear-gradient(135deg, var(--purple-900) 0%, var(--purple-700) 60%, var(--accent-600) 130%);
    box-shadow: var(--shadow-md);
    color: var(--white);

    @media (max-width: 768px) {
      padding: 2rem 1.4rem 1.75rem;
      border-radius: 22px;
    }
  }

  .contact-ring {
    position: absolute;
    top: -70px;
    right: -70px;
    width: 220px;
    height: 220px;
    border-radius: 50%;
    border: 38px solid rgba(196, 181, 253, 0.22);
    animation: hero-pulse 9s ease-in-out infinite;
  }

  .contact-dot {
    position: absolute;
    right: 18%;
    bottom: 2rem;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--accent-300);
    animation: hero-float 8s ease-in-out infinite;
  }

  .contact-eyebrow {
    position: relative;
    margin-bottom: 0.75rem;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent-300);
  }

  h2 {
    position: relative;
    max-width: 30rem;
    margin-bottom: 1rem;
    font-size: clamp(1.8rem, 4.5vw, 2.6rem);
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.15;
    color: var(--white);
  }

  .contact-text {
    position: relative;
    max-width: 34rem;
    font-size: 1.02rem;
    line-height: 1.65;
    color: var(--purple-100);
  }

  .contact-actions {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin: 1.75rem 0 1.4rem;
  }

  .contact-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1.4rem;
    border: 2px solid var(--white);
    border-radius: 999px;
    font-size: 0.95rem;
    font-weight: 600;
    transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;

    span {
      display: inline-block;
      transition: transform 0.2s ease;
    }

    &:hover {
      transform: translateY(-2px);

      span {
        transform: translateX(4px);
      }
    }
  }

  .contact-btn-solid {
    background: var(--white);
    color: var(--purple-900);

    &:hover {
      background: var(--accent-100);
    }
  }

  .contact-btn-ghost {
    background: transparent;
    color: var(--white);

    &:hover {
      background: var(--white);
      color: var(--purple-900);
    }
  }

  .contact-email {
    position: relative;
    font-size: 0.9rem;
    color: var(--purple-200);
  }
`;

export const Footer = styled.footer`
  padding: 2rem 1.25rem 2.5rem;
  border-top: 1px solid var(--line);
  text-align: center;

  .footer-inner {
    max-width: 1000px;
    margin: 0 auto;
  }

  .footer-name {
    margin-bottom: 0.9rem;
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--purple-900);
  }

  .footer-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    margin-bottom: 1.25rem;

    a {
      padding: 0.3rem 0.9rem;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: var(--white);
      color: var(--purple-700);
      font-size: 0.88rem;
      font-weight: 500;
      transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

      &:hover {
        background: var(--accent-100);
        border-color: var(--accent-500);
        transform: translateY(-2px);
      }
    }
  }

  .footer-meta {
    font-size: 0.85rem;
    color: var(--muted);
  }
`;

export const NavBar = styled.header`
  position: sticky;
  top: 0;
  width: 100%;
  z-index: 1000;
  background: ${(props) => (props.$isScrolled ? 'rgba(251, 248, 244, 0.78)' : 'rgba(251, 248, 244, 0)')};
  -webkit-backdrop-filter: ${(props) => (props.$isScrolled ? 'blur(14px) saturate(160%)' : 'none')};
  backdrop-filter: ${(props) => (props.$isScrolled ? 'blur(14px) saturate(160%)' : 'none')};
  border-bottom: 1px solid ${(props) => (props.$isScrolled ? 'var(--line)' : 'transparent')};
  box-shadow: ${(props) => (props.$isScrolled ? '0 10px 28px -18px rgba(43, 15, 77, 0.4)' : 'none')};
  transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

  .nav-content {
    position: relative;
    max-width: 1000px;
    margin: 0 auto;
    padding: 0.85rem 4rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  /* ---------- Logo ---------- */
  .logo {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    color: var(--purple-900);
  }

  .logo-mark {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--purple-700), var(--accent-500));
    color: var(--white);
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 600;
    transition: transform 0.25s ease;
  }

  .logo:hover .logo-mark {
    transform: rotate(-8deg) scale(1.06);
  }

  .logo-text {
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  /* ---------- Links ---------- */
  .nav-links {
    display: flex;
    gap: 0.25rem;
    align-items: center;

    a {
      padding: 0.45rem 0.95rem;
      border-radius: 999px;
      color: var(--muted);
      font-size: 0.93rem;
      font-weight: 500;
      transition: color 0.2s ease, background 0.2s ease;

      &:hover {
        color: var(--purple-700);
        background: var(--purple-50);
      }

      &.active {
        color: var(--purple-700);
        background: var(--purple-100);
      }
    }
  }

  /* ---------- Menu button (phones) ---------- */
  .menu-toggle {
    display: none;
    position: relative;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.85);

    span {
      position: absolute;
      left: 11px;
      width: 18px;
      height: 2px;
      border-radius: 2px;
      background: var(--purple-700);
      transition: transform 0.25s ease, opacity 0.2s ease, top 0.25s ease;
    }

    span:nth-child(1) { top: 14px; }
    span:nth-child(2) { top: 20px; }
    span:nth-child(3) { top: 26px; }

    &.open span:nth-child(1) { top: 20px; transform: rotate(45deg); }
    &.open span:nth-child(2) { opacity: 0; }
    &.open span:nth-child(3) { top: 20px; transform: rotate(-45deg); }
  }

  /* ---------- Scroll progress line ---------- */
  .progress {
    position: absolute;
    left: 0;
    bottom: -1px;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, var(--purple-700), var(--teal-500));
    transform: scaleX(0);
    transform-origin: left;
    pointer-events: none;
  }

  @media (max-width: 1050px) {
    .nav-content {
      padding-left: 2rem;
      padding-right: 2rem;
    }
  }

  /* ---------- Phones ---------- */
  @media (max-width: 900px) {
    .nav-content {
      padding: 0.7rem 1.25rem;
    }

    .menu-toggle {
      display: block;
    }

    .nav-links {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      flex-direction: column;
      align-items: stretch;
      gap: 0.25rem;
      padding: 0.75rem 1rem 1rem;
      background: rgba(251, 248, 244, 0.97);
      -webkit-backdrop-filter: blur(14px);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--line);
      box-shadow: 0 18px 30px -20px rgba(43, 15, 77, 0.45);
      opacity: 0;
      visibility: hidden;
      transform: translateY(-8px);
      transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s;

      &.open {
        opacity: 1;
        visibility: visible;
        transform: none;
      }

      a {
        padding: 0.75rem 1rem;
        border-radius: 12px;
        font-size: 1rem;
      }
    }
  }
`;

export const AppearedStrip = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 0.95rem 0 0.95rem 1.25rem;
  background: linear-gradient(90deg, var(--purple-900), var(--purple-800));
  color: var(--white);
  overflow: hidden;

  .label {
    flex-shrink: 0;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent-300);
  }

  .viewport {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);

    &:hover .track {
      animation-play-state: paused;
    }
  }

  .track {
    display: flex;
    width: max-content;
    list-style: none;
    animation: marquee 48s linear infinite;
  }

  li {
    position: relative;
    padding: 0 1.6rem;
    font-size: 0.95rem;
    font-weight: 500;
    white-space: nowrap;

    &::after {
      content: '✦';
      position: absolute;
      right: -0.4rem;
      color: var(--teal-300);
      font-size: 0.7rem;
      top: 50%;
      transform: translateY(-50%);
    }
  }

  @media (max-width: 768px) {
    gap: 0.9rem;
    padding-left: 1rem;

    li {
      font-size: 0.88rem;
    }
  }

  /* With "reduce motion" the strip stops scrolling and wraps instead */
  @media (prefers-reduced-motion: reduce) {
    .viewport {
      -webkit-mask-image: none;
      mask-image: none;
    }

    .track {
      width: auto;
      flex-wrap: wrap;
      row-gap: 0.4rem;
    }

    .copy {
      display: none;
    }
  }
`;