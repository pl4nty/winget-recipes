export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QuantumNous',
		repo: 'new-api',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/QuantumNous/new-api/releases/download/v{version}/new-api-v{version}.exe',
	],
});
