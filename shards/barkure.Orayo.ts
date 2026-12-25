export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'barkure',
		repo: 'Orayo',
	},
	urls: [
		'https://github.com/barkure/Orayo/releases/download/{github.rawTag}/Orayo-{github.rawTag}-Setup.exe',
	],
});
