export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JackboxUtility',
		repo: 'JackboxUtility',
	},
	urls: [
		'https://github.com/JackboxUtility/JackboxUtility/releases/download/{github.rawTag}/JackboxUtility_Windows.zip',
	],
});
