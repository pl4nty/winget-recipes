export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blocktronics',
		repo: 'moebius',
	},
	urls: [
		'https://github.com/blocktronics/moebius/releases/download/{github.rawTag}/Moebius.Setup.exe',
	],
});
