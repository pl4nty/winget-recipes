export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MarkSPowell',
		repo: 'VioLens',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/MarkSPowell/VioLens/releases/download/v{version}/VioLens-Setup-{version}.exe',
	],
});
