export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TEN-framework',
		repo: 'ten-framework',
	},
	urls: [
		'https://github.com/TEN-framework/ten-framework/releases/download/{github.rawTag}/tman-win-release-x64.zip',
	],
});
