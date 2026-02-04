<script lang="ts">
	import type { Chapter } from '$lib/data/chapters';
	import CollageGrid from './CollageGrid.svelte';

	interface Props {
		chapter: Chapter;
	}

	let { chapter }: Props = $props();
</script>

<section id="hero" class="relative min-h-screen flex flex-col justify-center px-4 md:px-8 py-16">
	<div class="relative max-w-7xl mx-auto w-full">
		<!-- Main title -->
		<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center w-full px-4">
			<h1
				class="font-[family-name:var(--font-heading)] text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-red tracking-tight leading-none"
			>
				{chapter.title}
			</h1>
			<div class="accent-line mt-6 mx-auto"></div>
			{#if chapter.subtitle}
				<p class="mt-4 md:mt-6 text-muted text-lg md:text-xl tracking-wide">
					{chapter.subtitle}
				</p>
			{/if}
		</div>

		<!-- Collage grid behind title -->
		<div class="opacity-60">
			<CollageGrid images={chapter.images} />
		</div>
	</div>

	<!-- Scroll indicator -->
	<div class="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator">
		<a href="#oman" class="flex flex-col items-center text-muted hover:text-text transition-colors" aria-label="Scroll to first chapter">
			<span class="text-xs tracking-widest uppercase mb-2">Scroll</span>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M12 5v14" />
				<path d="m19 12-7 7-7-7" />
			</svg>
		</a>
	</div>
</section>
