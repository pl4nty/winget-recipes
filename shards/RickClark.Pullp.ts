export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rkclark',
		repo: 'pullp',
	},
	urls: ['https://github.com/rkclark/pullp/releases/download/v{version}/Pullp-Setup-{version}.exe'],
});
