export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rkozlowski',
		repo: 'TigerMarkView',
	},
	urls: [
		'https://github.com/rkozlowski/TigerMarkView/releases/download/{github.rawTag}/TigerMarkView-{version}-win-x64-setup.exe',
	],
});
