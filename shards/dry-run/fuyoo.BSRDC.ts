export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fuyoo',
		repo: 'bs-redis-desktop-client',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/fuyoo/bs-redis-desktop-client/releases/download/v{version}/BS_{version}_x64-setup.exe',
	],
});
