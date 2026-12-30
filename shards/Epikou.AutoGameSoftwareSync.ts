export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Epikou',
		repo: 'AutoGameSoftwareSync',
	},
	urls: [
		'https://github.com/Epikou/AutoGameSoftwareSync/releases/download/v{version}/AutoGameSoftwareSync-v{version}-win-x64.zip',
	],
});
