export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'raincleaner',
		repo: 'RainCleaner',
	},
	urls: [
		'https://github.com/raincleaner/RainCleaner/releases/download/v{version}/RainCleaner-Setup-{version}.msi',
	],
});
