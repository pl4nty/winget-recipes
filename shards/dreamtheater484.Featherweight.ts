export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dreamtheater484',
		repo: 'featherweight',
	},
	urls: [
		'https://github.com/dreamtheater484/featherweight/releases/download/v{version}/Featherweight-{version}-Setup.exe',
	],
});
