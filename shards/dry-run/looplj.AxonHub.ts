export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'looplj',
		repo: 'axonhub',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/looplj/axonhub/releases/download/v{version}/axonhub_{version}_windows_amd64.zip',
		'https://github.com/looplj/axonhub/releases/download/v{version}/axonhub_{version}_windows_arm64.zip',
	],
});
