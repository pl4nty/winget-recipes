export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eddietisma',
		repo: 'krp',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/eddietisma/krp/releases/download/v{version}/krp_{version}_win-x64.zip',
		'https://github.com/eddietisma/krp/releases/download/v{version}/krp_{version}_win-arm64.zip',
	],
});
