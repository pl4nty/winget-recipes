export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mocchii2',
		repo: 'Separan',
		method: 'api-sort',
		tagRegex: /^v(?=\d+\.\d+\.\d+$)/,
	},
	urls: [
		'https://github.com/mocchii2/Separan/releases/download/{github.rawTag}/separan-installer.exe',
	],
});
