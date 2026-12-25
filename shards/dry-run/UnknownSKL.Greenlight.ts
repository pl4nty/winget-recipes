export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unknownskl',
		repo: 'greenlight',
	},
	urls: [
		'https://github.com/unknownskl/greenlight/releases/download/v{version}/Greenlight-Setup-{version}.exe',
	],
});
