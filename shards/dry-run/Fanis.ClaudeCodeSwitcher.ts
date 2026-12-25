export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fanis',
		repo: 'claude-code-switcher',
	},
	urls: [
		'https://github.com/fanis/claude-code-switcher/releases/download/{version}/claude-code-switcher.exe',
	],
});
