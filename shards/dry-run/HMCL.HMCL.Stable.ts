export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HMCL-dev',
		repo: 'HMCL',
	},
	urls: ['https://github.com/HMCL-dev/HMCL/releases/download/v{version}/HMCL-{version}.exe'],
});
