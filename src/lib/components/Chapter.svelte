<script lang="ts">
	import type { Chapter } from '$lib/data/chapters';
	import CollageGrid from './CollageGrid.svelte';

	interface Props {
		chapter: Chapter;
		titlePosition?: 'left' | 'right' | 'center';
	}

	let { chapter, titlePosition = 'left' }: Props = $props();

	let element: HTMLElement | undefined = $state();
	let isVisible = $state(false);

	$effect(() => {
		if (!element) return;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						isVisible = true;
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.1 }
		);

		observer.observe(element);

		return () => observer.disconnect();
	});

	const positionClass = $derived(() => {
		switch (titlePosition) {
			case 'right':
				return 'right-4 md:right-8 text-right';
			case 'center':
				return 'left-1/2 -translate-x-1/2 text-center';
			case 'left':
			default:
				return 'left-4 md:left-8 text-left';
		}
	});
</script>

<section
	bind:this={element}
	id={chapter.id}
	class="relative min-h-screen py-16 md:py-24 px-4 md:px-8 fade-in"
	class:visible={isVisible}
>
	<div class="relative max-w-7xl mx-auto">
		<!-- Title overlay -->
		<div class="absolute top-8 md:top-16 z-10 {positionClass()}">
			<h2
				class="font-[family-name:var(--font-heading)] text-4xl md:text-6xl lg:text-7xl font-semibold text-red tracking-tight leading-none"
			>
				{chapter.title}
			</h2>
			<div class="accent-line mt-4"></div>
		</div>

		<!-- Collage grid -->
		<div class="pt-24 md:pt-32">
			<CollageGrid images={chapter.images} />
		</div>

		<!-- Caption -->
		{#if chapter.caption}
			<p class="mt-6 md:mt-8 text-muted text-sm md:text-base max-w-xl">
				{chapter.caption}
			</p>
		{/if}
	</div>
</section>
