<script lang="ts">
	import type { Chapter } from '$lib/data/chapters';
	import CollageGrid from './CollageGrid.svelte';

	interface CreditLink {
		label: string;
		url: string;
		handle: string;
	}

	interface Props {
		chapter: Chapter;
		name: string;
		tagline: string;
		links: CreditLink[];
		copyright: string;
	}

	let { chapter, name, tagline, links, copyright }: Props = $props();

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
</script>

<footer
	bind:this={element}
	id={chapter.id}
	class="relative min-h-screen flex flex-col justify-center px-4 md:px-8 py-16 fade-in"
	class:visible={isVisible}
>
	<div class="relative max-w-7xl mx-auto w-full">
		<!-- Finito title -->
		<div class="text-center mb-12 md:mb-16">
			<h2
				class="font-[family-name:var(--font-heading)] text-5xl md:text-7xl lg:text-8xl font-bold text-red tracking-tight italic"
			>
				{chapter.title}
			</h2>
		</div>

		<!-- Water imagery -->
		<div class="mb-12 md:mb-16 opacity-70">
			<CollageGrid images={chapter.images} class="max-h-[400px]" />
		</div>

		<!-- Credits block -->
		<div class="text-center space-y-6">
			<div>
				<h3 class="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-semibold text-text">
					{name}
				</h3>
				<p class="mt-2 text-muted text-sm md:text-base">
					{tagline}
				</p>
			</div>

			<!-- Links -->
			<nav class="flex flex-wrap justify-center gap-4 md:gap-8" aria-label="Social links">
				{#each links as link}
					<a
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						class="text-text hover:text-red transition-colors text-sm md:text-base"
					>
						<span class="sr-only">{link.label}:</span>
						{link.handle}
					</a>
				{/each}
			</nav>

			<!-- Copyright -->
			<p class="text-muted text-xs pt-8">
				{copyright}
			</p>
		</div>
	</div>
</footer>
