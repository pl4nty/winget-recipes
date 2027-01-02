export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'makr-code',
		repo: 'ThemisDB',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/makr-code/ThemisDB/releases/download/v{version}/ThemisDB-COMMUNITY-{version}-windows-x64.zip',
	],
});
