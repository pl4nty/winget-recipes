export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jonathan-spectrumintegrators',
		repo: 'sercat',
	},
	urls: [
		'https://github.com/jonathan-spectrumintegrators/sercat/releases/download/v{version}/sercat-{version}-win-x64.zip',
	],
});
