export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tsabo',
		repo: 'ClipMate',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/Tsabo/ClipMate/releases/download/v{version}/ClipMate-Setup-{version}.exe',
	],
});
