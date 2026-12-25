export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NuvioMedia',
		repo: 'NuvioDesktop',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/NuvioMedia/NuvioDesktop/releases/download/{version}/Nuvio-Windows-x64-{version}.msi',
	],
});
