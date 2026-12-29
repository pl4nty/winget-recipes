export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huxingyi',
		repo: 'dust3d',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/huxingyi/dust3d/releases/download/{version}/dust3d-{version}.zip',
	],
});
