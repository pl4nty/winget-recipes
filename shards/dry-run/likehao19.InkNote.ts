export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'likehao19',
		repo: 'InkNote',
	},
	urls: [
		'https://github.com/likehao19/InkNote/releases/download/v{version}/InkNote-Windows-x64-Setup.exe',
	],
});
