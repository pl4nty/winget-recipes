export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rkozlowski',
		repo: 'TigerSetup',
	},
	urls: [
		'https://github.com/rkozlowski/TigerSetup/releases/download/{github.rawTag}/TigerSetup-{version}-Setup.exe',
	],
});
