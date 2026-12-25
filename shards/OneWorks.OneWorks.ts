export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oneworks-ai',
		repo: 'app',
		method: 'api-list',
		tagRegex: /^pkg\/oneworks\/v/,
	},
	urls: [
		'https://github.com/oneworks-ai/app/releases/download/{github.rawTag}/oneworks-windows-{version}.msi',
	],
});
