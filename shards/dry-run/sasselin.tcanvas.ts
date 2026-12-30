export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sasselin',
		repo: 'tcanvas',
	},
	urls: [
		'https://github.com/sasselin/tcanvas/releases/download/v{version}/tcanvas-v{version}-setup-x64.exe',
	],
});
