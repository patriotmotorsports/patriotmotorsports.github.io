<script lang="ts">
  import { marked } from "marked";

  let { image, markdown }: { image: string; markdown: string } = $props();
  let expanded = $state(false);
  let articleDialog = $state<HTMLDialogElement>();

  const previewMarkdown = $derived(
    markdown
      .split(/\r?\n/)
      .filter((line) => line.trim().length > 0)
      .slice(0, 2)
      .join("\n\n"),
  );
  const previewHtml = $derived(marked.parse(previewMarkdown, { async: false }));
  const articleHtml = $derived(marked.parse(markdown, { async: false }));

  $effect(() => {
    if (!articleDialog) return;

    if (expanded && !articleDialog.open) {
      articleDialog.showModal();
    } else if (!expanded && articleDialog.open) {
      articleDialog.close();
    }

    if (!expanded) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  });
</script>

<article
  class="post"
  role="button"
  tabindex="0"
  aria-label="Open news article"
  onclick={() => (expanded = true)}
  onkeydown={(event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      expanded = true;
    }
  }}
>
  <div class="image-wrapper">
    <img class="preview-image" src={image} alt="News article cover" loading="lazy" />
  </div>

  <div class="post-body">
    <div class="post-preview">
      {@html previewHtml}
    </div>
    <span class="read-more" aria-hidden="true">
      Read <span class="arrow">→</span>
    </span>
  </div>
</article>

<dialog
  class="fullsize"
  aria-label="News article"
  bind:this={articleDialog}
  onclose={() => (expanded = false)}
>
  <div class="dialog-topbar">
    <div class="topbar-inner">
      <button class="back-button" type="button" onclick={() => (expanded = false)}>
        <span class="arrow">←</span> Go Back
      </button>
    </div>
  </div>

  <article class="fullsize-inner">
    <div class="article-hero">
      <img class="article-image" src={image} alt="News article" />
    </div>
    <div class="article-content">
      {@html articleHtml}
    </div>
  </article>
</dialog>

<style>
  .post,
  .back-button {
    --cut: 18px;
    clip-path: polygon(
      0 0,
      calc(100% - var(--cut)) 0,
      100% var(--cut),
      100% 100%,
      var(--cut) 100%,
      0 calc(100% - var(--cut))
    );
  }

  .post {
    display: grid;
    grid-template-columns: 1fr;
    width: min(960px, calc(100% - 2rem));
    min-width: 0;
    margin: 1.75rem auto;
    background: var(--primary);
    color: var(--ink, #111);
    border: 4px solid var(--primary);
    box-shadow:
      0 10px 25px -5px rgb(0 0 0 / 60%),
      0 4px 10px -2px rgb(0 0 0 / 40%);
    cursor: pointer;
    transition:
      transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 220ms ease,
      filter 220ms ease;
  }

  @media (min-width: 720px) {
    .post {
      grid-template-columns: 42% 1fr;
      align-items: stretch;
    }
  }

  .post:hover {
    box-shadow:
      0 18px 32px -6px rgb(0 0 0 / 75%),
      0 6px 14px -3px rgb(0 0 0 / 50%);
    filter: brightness(1.03);
  }

  .post:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 4px;
  }

  .image-wrapper {
    position: relative;
    overflow: hidden;
    /*aspect-ratio: 16 / 9;*/
  }

  @media (min-width: 720px) {
    .image-wrapper {
      aspect-ratio: auto;
      min-height: 240px;
    }
  }

  .preview-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit:fill;
    transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
  }


  .post-body {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.25rem;
    padding: clamp(1.25rem, 3.5vw, 2rem);
    min-width: 0;
  }

  .post-preview {
    overflow-wrap: anywhere;
  }

  .post-preview :global(h1),
  .post-preview :global(h2) {
    margin: 0 0 0.65rem;
    font-size: clamp(1.35rem, 2.8vw, 1.85rem);
    font-weight: 800;
    line-height: 1.18;
    letter-spacing: -0.02em;
  }

  .post-preview :global(p) {
    margin: 0;
    line-height: 1.55;
    opacity: 0.9;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .read-more {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    opacity: 0.85;
    transition: 180ms ease;
  }


  .post:hover .read-more {
    opacity: 1;
    transform: skew(5deg, 1deg);
  }


  /* --- Fullscreen Modal Reader --- */
  .fullsize {
    position: fixed;
    inset: 0;
    width: 100%;
    max-width: none;
    height: 100dvh;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    overflow-y: auto;
    background:
      linear-gradient(to bottom, rgb(14 14 14 / 58%), rgb(14 14 14 / 56%)),
      var(--ink) url("/asphalt.jpg") center / 480px repeat;
    color: #f4f4f5;
    opacity: 0;
    transition:
      opacity 200ms ease;
  }

  .fullsize:not([open]) {
    display: none;
  }

  .fullsize[open] {
    opacity: 1;
  }

  .fullsize::backdrop {
    background: rgb(10 10 10 / 88%);
    backdrop-filter: blur(6px);
  }

  .dialog-topbar {
    position: sticky;
    top: 0;
    z-index: 10;
    padding: 1rem clamp(1rem, 4vw, 3rem);
    background: rgb(17 17 17 / 80%);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgb(255 255 255 / 10%);
  }

  .topbar-inner {
    width: min(100%, 820px);
    margin: 0 auto;
  }

  .back-button {
    --cut: 10px;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 42px;
    padding: 0.55rem 1.15rem;
    border: 0;
    background: var(--primary);
    color: var(--ink, #111);
    cursor: pointer;
    font: inherit;
    font-size: 0.9rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    transition:
      transform 160ms ease,
      filter 160ms ease;
  }

  .back-button:hover {
    filter: brightness(1.08);
    transform: skew(-5deg, 1deg);
  }

  .back-button:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }

  .fullsize-inner {
    width: min(100%, 820px);
    margin: 0 auto;
    padding: clamp(1.5rem, 4vw, 2.5rem) clamp(1rem, 4vw, 3rem) 4rem;
  }

  .article-hero {
    margin-bottom: 2.25rem;
    border-radius: 2px;
    overflow: hidden;
    background: rgb(0 0 0 / 45%);
    border: 1px solid rgb(255 255 255 / 12%);
    --cut: 32px;
    clip-path: polygon(
      0 0,
      calc(100% - var(--cut)) 0,
      100% var(--cut),
      100% 100%,
      var(--cut) 100%,
      0 calc(100% - var(--cut))
    );
  }

  .article-image {
    display: block;
    width: 100%;
    height: auto;
    max-height: 62vh;
    margin: 0 auto;
    object-fit: contain;
  }

  .article-content {
    width: 100%;
    max-width: 68ch;
    margin: 0 auto;
    overflow-wrap: anywhere;
    font-size: clamp(1.05rem, 1.8vw, 1.18rem);
    line-height: 1.75;
    color: #e4e4e7;
  }

  .article-content :global(h1) {
    margin: 0 0 1.25rem;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: #fff;
  }

  .article-content :global(h2),
  .article-content :global(h3) {
    margin: 2rem 0 0.75rem;
    font-weight: 700;
    line-height: 1.25;
    color: #fff;
  }

  .article-content :global(p) {
    margin: 0 0 1.35rem;
  }

  .article-content :global(blockquote) {
    margin: 1.75rem 0;
    padding: 0.75rem 1.25rem;
    border-left: 4px solid var(--primary);
    background: rgb(255 255 255 / 4%);
    font-style: italic;
    color: #fff;
  }

  .article-content :global(strong) {
    color: var(--primary);
    font-weight: 800;
  }

  .article-content :global(a) {
    color: var(--primary);
    font-weight: 700;
    text-decoration: underline;
    text-decoration-color: var(--secondary, currentColor);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.22em;
    transition:
      color 180ms ease,
      text-decoration-color 180ms ease;
  }

  .article-content :global(a:hover),
  .article-content :global(a:focus-visible) {
    color: #fff;
    text-decoration-color: var(--primary);
  }

  .article-content :global(img),
  .article-content :global(video),
  .article-content :global(iframe) {
    max-width: 100%;
    border-radius: 4px;
    margin: 1.5rem 0;
  }
</style>
