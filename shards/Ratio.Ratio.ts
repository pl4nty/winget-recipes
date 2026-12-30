export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adrianhqs',
		repo: 'ratio-releases',
	},
	urls: [
		'https://github.com/adrianhqs/ratio-releases/releases/download/v{version}/Ratio-Setup-x64.exe',
		'https://github.com/adrianhqs/ratio-releases/releases/download/v{version}/Ratio-Setup-arm64.exe',
	],
});
