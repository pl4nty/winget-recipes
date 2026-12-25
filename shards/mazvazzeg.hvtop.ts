export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mazvazzeg',
		repo: 'hvtop',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/mazvazzeg/hvtop/releases/download/{github.rawTag}/hvtop-{version}-win-x64-portable.zip',
	],
});
