export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moltis-org',
		repo: 'moltis',
	},
	urls: [
		'https://github.com/moltis-org/moltis/releases/download/{version}/moltis-{version}-x86_64-pc-windows-msvc.exe',
	],
});
