<script lang="ts">
  import PostLayout from "../components/PostLayout.svelte";
  import type { ComponentType } from "svelte";

  const posts: Record<string, { default: ComponentType }> = import.meta.glob(
    "/src/pages/news/*.md",
    { eager: true },
  );
</script>

<main class="content">
  <br /><br />
  <section class="section">
    <h1 class="section-title">News</h1>
  </section>

  {#each Object.entries(posts) as [path, importPost]}
    <PostLayout image={new URL(path.replace("md", "jpg"), import.meta.url).href}>
      {#await importPost then { default: Post }}<Post />{/await}
    </PostLayout>
  {/each}

  <section class="section"></section>
</main>

<style>
  section {
    padding: 32px 20vw;
  }
</style>
