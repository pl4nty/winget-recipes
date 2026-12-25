export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mar10',
		repo: 'wsgidav',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/mar10/wsgidav/releases/download/v{version}/wsgidav-{version}.0-win64.msi',
	],
});
