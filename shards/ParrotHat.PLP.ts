export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'parrothat',
		repo: 'plp',
	},
	urls: [
		'https://github.com/parrothat/plp/releases/download/{github.rawTag}/plp-{version}-installer-x64.exe',
	],
});
