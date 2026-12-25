export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iqfareez',
		repo: 'SeriLink',
	},
	urls: [
		'https://github.com/iqfareez/SeriLink/releases/download/{github.rawTag}/SeriLinkSetup.exe',
	],
});
