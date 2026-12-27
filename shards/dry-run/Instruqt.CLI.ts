export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'instruqt',
		repo: 'cli',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/instruqt/cli/releases/download/{version}/instruqt-windows-amd64.zip',
		'https://github.com/instruqt/cli/releases/download/{version}/instruqt-windows-arm64.zip',
	],
});
