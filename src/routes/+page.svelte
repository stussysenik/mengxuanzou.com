<script lang="ts">
	import { onMount } from 'svelte';

	let isLoading = $state(true);
	let contentVisible = $state(false);

	onMount(() => {
		// Cinematic loading - show for a moment then fade
		const timer = setTimeout(() => {
			isLoading = false;
			// Trigger content reveal after loading fades
			setTimeout(() => {
				contentVisible = true;
			}, 400);
		}, 1200);

		return () => clearTimeout(timer);
	});
</script>

<!-- Cinematic Loading Screen -->
{#if isLoading}
<div class="loading-screen" class:fade-out={!isLoading}>
	<div class="loading-line"></div>
	<div class="loading-text">
		<span>Loading</span>
		<span class="loading-cursor"></span>
	</div>
</div>
{/if}

<main class="h-screen flex flex-col items-center justify-center px-6 py-16">
	<div class="text-center max-w-4xl content-reveal" class:visible={contentVisible}>
		<!-- Main title -->
		<h1 class="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-red tracking-tight leading-[1.1]">
			TIME, INTENTION<br />AND SOUL PURPOSE
		</h1>

		<!-- Accent line -->
		<div class="accent-line mt-8 sm:mt-10 mx-auto"></div>

		<!-- Links -->
		<div class="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-12">
			<a
				href="https://mxzou.com"
				target="_blank"
				rel="noopener noreferrer"
				class="link-mxzou link-cinematic text-text text-base sm:text-lg tracking-wide"
			>
				mxzou.com
			</a>
			<a
				href="https://stussysenik.com"
				target="_blank"
				rel="noopener noreferrer"
				class="link-stussysenik link-cinematic text-text text-base sm:text-lg tracking-wide"
			>
				stussysenik.com
			</a>
		</div>
	</div>
</main>
