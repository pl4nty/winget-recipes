export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OwenMcGirr',
		repo: 'useful-topmost',
	},
	urls: [
		'https://github.com/OwenMcGirr/useful-topmost/releases/download/v{version}/useful-topmost-{version}-win-x64.exe',
	],
});
