export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jhao0413',
		repo: 'diple',
	},
	urls: [
		'https://github.com/jhao0413/diple/releases/download/{github.rawTag}/diple-x86_64-pc-windows-msvc.zip',
	],
});
