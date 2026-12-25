export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lbryio',
		repo: 'lbry-desktop',
	},
	urls: [
		'https://github.com/lbryio/lbry-desktop/releases/download/{github.rawTag}/LBRY_{version}.exe',
	],
});
