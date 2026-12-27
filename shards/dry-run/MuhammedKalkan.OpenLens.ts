export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MuhammedKalkan',
		repo: 'OpenLens',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/MuhammedKalkan/OpenLens/releases/download/v{version}/OpenLens.Setup.{version}.exe',
		'https://github.com/MuhammedKalkan/OpenLens/releases/download/v{version}/OpenLens.{version}.msi',
	],
});
