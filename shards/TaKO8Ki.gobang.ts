export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TaKO8Ki',
		repo: 'gobang',
	},
	urls: [
		'https://github.com/TaKO8Ki/gobang/releases/download/{github.rawTag}/gobang-{version}-x86_64-pc-windows-msvc.zip',
	],
});
