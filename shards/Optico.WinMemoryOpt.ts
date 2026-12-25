export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chienhaoc',
		repo: 'WinMemoryOpt',
	},
	urls: [
		'https://github.com/chienhaoc/WinMemoryOpt/releases/download/v{version}/WinMemoryOpt-Setup-{version}.exe',
	],
});
