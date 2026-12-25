export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'issinoho',
		repo: 'loadbearer',
	},
	urls: [
		'https://github.com/issinoho/loadbearer/releases/download/{github.rawTag}/loadbearer-{version}-x86_64-pc-windows-msvc.zip',
	],
});
