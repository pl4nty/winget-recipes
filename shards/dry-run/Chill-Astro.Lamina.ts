export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chill-Astro',
		repo: 'Lamina-Calculator',
	},
	urls: ['https://github.com/Chill-Astro/Lamina-Calculator/releases/download/v{version}/Setup.exe'],
});
