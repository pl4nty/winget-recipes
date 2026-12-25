export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'darrenprx',
		repo: 'lolPing',
	},
	urls: [
		'https://github.com/darrenprx/lolPing/releases/download/v{version}/lolPing-Setup-{version}.exe',
	],
});
