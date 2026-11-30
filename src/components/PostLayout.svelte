<script>
  import { marked } from "marked";
  import { onMount } from "svelte";
  let { image } = $props();

  let slot;
  let fullSize;
  let fullContent;
  let content;
  onMount(() => {
    console.log(slot.innerHTML);
    content = marked.parse(
      slot.innerHTML.replaceAll("<!--", "").replaceAll("-->", ""),
    );
    console.log(content);
    slot.innerHTML = "";
    slot.innerHTML = content;
    fullContent.innerHTML = content;
    let first = [...slot.children].slice(0, 2);
    slot.innerHTML = "";
    slot.append(...first);
  });
</script>

<section
  class="section post"
  on:click={() => {
    fullSize.style.visibility = "visible";
    fullSize.style.opacity = "1";
  }}
  bind:this={slot}
>
  <slot />
</section>

<div class="fullsize" bind:this={fullSize}>
  <button
    on:click={() => {
      fullSize.style.visibility = "hidden";
      fullSize.style.opacity = "0";
    }}>Go Back</button
  >
  
  <img src={image} alt="News">
  <div id="content" bind:this={fullContent}></div>
</div>

<style>
  .post {
    margin: 32px 20vw;
    padding: 30px;
    box-shadow: 0px 2px 3px black;
    background: var(--primary);
    border: 1px solid rgba(255, 255, 255, 0.5);
    cursor: pointer;
    clip-path: polygon(0 0, 94% 0, 100% 10%, 100% 100%, 6% 100%, 0 90%);
  }
  .fullsize {
    height: 100vh;
    position: absolute;
    overflow-y: scroll;
    top: 0;
    z-index: 200000;
    margin: 32px 20vw;
    padding: 50px;
    background: var(--ink);
    visibility: hidden;
    opacity: 0;
    transition: opacity 500ms;
    box-shadow:
      0px 0px 100px 0px var(--secondary),
      inset 0px 0px 100px 0px var(--secondary);
  }
  .fullsize img {
    width:100%;
  }
  .fullsize button {
    background: var(--primary);
    border: none;
    position: fixed;
    cursor: pointer;
    box-shadow: 0px 0px 4px 0px var(--secondary);
    clip-path: polygon(0 0, 94% 0, 100% 10%, 100% 100%, 6% 100%, 0 90%);
  }
</style>
