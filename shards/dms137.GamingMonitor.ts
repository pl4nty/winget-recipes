export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dms137',
		repo: 'gamingMonitor',
	},
	urls: [
		'https://github.com/dms137/gamingMonitor/releases/download/v{version}/GamingMonitor-v{version}-win-x64.zip',
	],
});
