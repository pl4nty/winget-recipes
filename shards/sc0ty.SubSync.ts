export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sc0ty',
		repo: 'subsync',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/sc0ty/subsync/releases/download/{github.rawTag}/subsync-{version}.0-amd64.msi',
	],
});
