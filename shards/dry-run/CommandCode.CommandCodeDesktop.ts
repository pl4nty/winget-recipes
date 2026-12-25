export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CommandCodeAI',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/CommandCodeAI/desktop/releases/download/v{version}/CommandCode-Setup.exe',
	],
});
