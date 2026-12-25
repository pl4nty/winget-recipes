export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BrightBlock',
		repo: 'hyprlayer-cli',
	},
	urls: [
		'https://github.com/BrightBlock/hyprlayer-cli/releases/download/v{version}/hyprlayer-x86_64-pc-windows-msvc.exe',
	],
});
