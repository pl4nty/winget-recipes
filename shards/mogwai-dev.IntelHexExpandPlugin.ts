export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mogwai-dev',
		repo: 'IntelHexExpandPlugin',
	},
	urls: [
		'https://github.com/mogwai-dev/IntelHexExpandPlugin/releases/download/v{version}/IntelHexExpandPlugin-x64-setup.exe',
	],
});
