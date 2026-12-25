export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openchamber',
		repo: 'openchamber',
	},
	urls: [
		'https://github.com/openchamber/openchamber/releases/download/v{version}/OpenChamber-{version}-win-x64.exe',
	],
});
