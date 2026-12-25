export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AppFlowy-IO',
		repo: 'AppFlowy',
	},
	urls: [
		'https://github.com/AppFlowy-IO/AppFlowy/releases/download/{version}/AppFlowy-{version}-windows-x86_64.exe',
	],
});
