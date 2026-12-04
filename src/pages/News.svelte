<script lang="ts">
  import PostLayout from "../components/PostLayout.svelte";

  const posts = import.meta.glob<string>(
    "/src/pages/news/*.md",
    { eager: true, query: "?raw", import: "default" },
  );
</script>

<div class="news-page">
  <section class="news-heading">
    <h1 class="section-title">News</h1>
  </section>

  {#each [...Object.entries(posts)].reverse() as [path, importPost]}
    <PostLayout
      image={`/news/${path.split("/").at(-1)?.replace(/\.md$/, ".jpg")}`}
      markdown={importPost}
    />
  {/each}

</div>

<style>
  .news-page {
    width: 100%;
    min-width: 0;
    padding: 5rem 0 2rem;
  }
  .news-heading {
    width: min(960px, calc(100% - 2rem));
    margin: 0 auto;
    padding: 1.5rem 0;
    text-align: center;
  }
  .section-title {
    margin: 0;
    overflow-wrap: anywhere;
  }
</style>
