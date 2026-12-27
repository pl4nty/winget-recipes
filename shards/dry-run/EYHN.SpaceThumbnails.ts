export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EYHN',
		repo: 'space-thumbnails',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/EYHN/space-thumbnails/releases/download/v{version}/space-thumbnails-installer.msi',
	],
});
