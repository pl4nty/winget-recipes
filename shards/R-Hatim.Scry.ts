export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'R-Hatim',
		repo: 'scry',
	},
	urls: [
		'https://github.com/R-Hatim/scry/releases/download/v{version}/scry-{version}-setup-x64.exe',
		'https://github.com/R-Hatim/scry/releases/download/v{version}/scry-{version}-setup-arm64.exe',
	],
});
