export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ashishBharadwaj',
		repo: 'flawesome',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/ashishBharadwaj/flawesome/releases/download/{github.rawTag}/Flawesome.Setup.{version}.exe',
	],
});
