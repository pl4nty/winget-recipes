export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '101yogeshsharma',
		repo: 'NullByte',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/101yogeshsharma/NullByte/releases/download/v{version}/NullByte-Setup-{version}.exe',
	],
});
