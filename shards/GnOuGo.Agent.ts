export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GnouGo',
		repo: 'GnouGo',
	},
	urls: [
		'https://github.com/GnouGo/GnouGo/releases/download/{github.rawTag}/gnougo-win-x64.zip',
		'https://github.com/GnouGo/GnouGo/releases/download/{github.rawTag}/gnougo-win-arm64.zip',
	],
});
