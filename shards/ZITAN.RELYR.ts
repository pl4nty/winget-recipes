export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zitan-source',
		repo: 'RELYR',
	},
	urls: [
		'https://github.com/zitan-source/RELYR/releases/download/v{version}/RELYR-Setup-{version}.exe',
	],
});
