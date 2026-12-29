export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Shadoww23',
		repo: 'releaseguard',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/Shadoww23/releaseguard/releases/download/v{version}/ReleaseGuard-{version}-win64.zip',
	],
});
