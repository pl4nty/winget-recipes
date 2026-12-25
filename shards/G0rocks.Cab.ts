export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'G0rocks',
		repo: 'cab',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: ['https://github.com/G0rocks/cab/releases/download/{github.rawTag}/cab.exe'],
});
