export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JuanjoFuchs',
		repo: 'atref',
	},
	urls: [
		'https://github.com/JuanjoFuchs/atref/releases/download/v{version}/atref-{version}-windows-x64.exe',
	],
});
