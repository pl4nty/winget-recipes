export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'solidiquis',
		repo: 'erdtree',
	},
	urls: [
		'https://github.com/solidiquis/erdtree/releases/download/{github.rawTag}/erd-{github.rawTag}-x86_64-pc-windows-msvc.exe',
	],
});
