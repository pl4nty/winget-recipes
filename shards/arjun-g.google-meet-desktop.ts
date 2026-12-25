export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arjun-g',
		repo: 'google-meet-desktop',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/arjun-g/google-meet-desktop/releases/download/{github.rawTag}/Google.Meet.Setup.{version}.exe',
	],
});
