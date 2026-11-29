<script lang="ts">
  let { playing, ended, onclick }: { playing: boolean; ended: boolean; onclick: () => void } =
    $props();
</script>

<button
  type="button"
  {onclick}
  aria-controls="kai-film"
  data-state={playing ? 'playing' : ended ? 'ended' : 'paused'}
>
  <span aria-hidden="true">{playing ? 'Ⅱ' : '▷'}</span>
  <span class="label">{playing ? 'Pause film' : ended ? 'Replay film' : 'Play film'}</span>
</button>

<style>
  button {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    min-height: 44px;
    padding: 0.5rem 0.25rem;
    border: 0;
    background: transparent;
    color: var(--color-cream);
    font: inherit;
    font-size: 0.875rem;
    cursor: pointer;
  }
  button:hover {
    text-decoration: underline;
    text-underline-offset: 0.35em;
  }
  span[aria-hidden='true'] {
    color: var(--color-copper);
    font-size: 1.15rem;
  }
</style>
