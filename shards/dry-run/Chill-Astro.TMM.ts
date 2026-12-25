export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chill-Astro',
		repo: 'Trust-My-Msix',
	},
	urls: [
		'https://github.com/Chill-Astro/Trust-My-Msix/releases/download/v{version}/tmm.exe',
		'https://github.com/Chill-Astro/Trust-My-Msix/releases/download/v{version}/Setup.exe',
	],
});
