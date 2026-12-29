export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BoazCohenJ',
		repo: 'OutageLog',
	},
	urls: [
		'https://github.com/BoazCohenJ/OutageLog/releases/download/v{version}/OutageLog.exe',
	],
});
