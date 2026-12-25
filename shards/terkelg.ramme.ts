export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'terkelg',
		repo: 'ramme',
	},
	urls: [
		'https://github.com/terkelg/ramme/releases/download/{github.rawTag}/Ramme-Setup-{version}.exe',
	],
});
