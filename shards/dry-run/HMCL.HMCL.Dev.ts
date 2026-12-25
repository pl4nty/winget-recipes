export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HMCL-dev',
		repo: 'HMCL',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: ['https://github.com/HMCL-dev/HMCL/releases/download/v{version}/HMCL-{version}.exe'],
});
