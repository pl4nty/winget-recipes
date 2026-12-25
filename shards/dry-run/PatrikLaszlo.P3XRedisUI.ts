export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'patrikx3',
		repo: 'redis-ui',
	},
	urls: [
		'https://github.com/patrikx3/redis-ui/releases/download/v{version}/P3X-Redis-UI-Setup-{version}.exe',
	],
});
