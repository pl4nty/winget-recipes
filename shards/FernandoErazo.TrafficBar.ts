export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xev777',
		repo: 'TrafficBar',
	},
	urls: [
		'https://github.com/xev777/TrafficBar/releases/download/v{version}/TrafficBar-Setup-{version}.exe',
	],
});
