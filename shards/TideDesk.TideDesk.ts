export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cristiangirlea',
		repo: 'tidedesk',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/cristiangirlea/tidedesk/releases/download/v{version}/tidedesk-{version}-windows-x64.zip',
	],
});
