export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'torakiki',
		repo: 'pdfsam',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/torakiki/pdfsam/releases/download/{github.rawTag}/pdfsam-basic-{version}-windows-x64.msi',
	],
});
