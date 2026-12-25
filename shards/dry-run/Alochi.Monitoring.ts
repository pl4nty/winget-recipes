export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rusthype',
		repo: 'alochi-monitoring',
	},
	urls: [
		'https://github.com/rusthype/alochi-monitoring/releases/download/v{version}/alochi-monitoring-windows.zip',
	],
});
