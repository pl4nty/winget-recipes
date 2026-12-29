export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'knightynite',
		repo: 'ixpat',
		method: 'api-sort',
		tagRegex: /^win-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/knightynite/ixpat/releases/download/{github.rawTag}/iXpat-Setup-{version}-x64.exe',
	],
});
