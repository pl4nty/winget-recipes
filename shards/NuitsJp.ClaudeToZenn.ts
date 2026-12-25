export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nuitsjp',
		repo: 'ClaudeToZenn',
	},
	urls: [
		'https://github.com/nuitsjp/ClaudeToZenn/releases/download/{github.rawTag}/ClaudeToZenn-{version}-setup.exe',
	],
});
