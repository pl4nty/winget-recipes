export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fairdataihub',
		repo: 'SODA-for-SPARC',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/fairdataihub/SODA-for-SPARC/releases/download/v{version}/soda-for-sparc-{version}-setup.exe',
	],
});
