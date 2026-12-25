export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Prism-Shadow',
		repo: 'penguin-harness',
	},
	urls: [
		'https://github.com/Prism-Shadow/penguin-harness/releases/download/v{version}/penguin-desktop-win32-x64.exe',
	],
});
