export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'tui-test',
	},
	urls: [
		'https://github.com/microsoft/tui-test/releases/download/{github.rawTag}/tui-test-x86_64-pc-windows-msvc.zip',
	],
});
