export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devhubapp',
		repo: 'devhub',
	},
	urls: [
		'https://github.com/devhubapp/devhub/releases/download/{github.rawTag}/DevHub-Setup-{version}.exe',
	],
});
