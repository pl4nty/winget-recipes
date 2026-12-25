export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'memvid',
		repo: 'memory-cli',
	},
	urls: [
		'https://github.com/memvid/memory-cli/releases/download/{github.rawTag}/memorycli-x86_64-pc-windows-msvc.zip',
	],
});
