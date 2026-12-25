export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sentialx',
		repo: 'multrin',
	},
	urls: [
		'https://github.com/sentialx/multrin/releases/download/{github.rawTag}/Multrin-Setup-{version}.exe',
	],
});
