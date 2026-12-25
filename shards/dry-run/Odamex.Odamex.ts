export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'odamex',
		repo: 'odamex',
	},
	urls: ['https://github.com/odamex/odamex/releases/download/{version}/odamex-win-{version}.exe'],
});
