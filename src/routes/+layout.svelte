<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>MXZ | AUDIO-VISUAL VERSE</title>
	<meta name="description" content="Time, intention and soul purpose. Audio-visual moments by Mengxuan Zou." />
</svelte:head>

<div class="wip-badge">WIP</div>

{@render children()}
