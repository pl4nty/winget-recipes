export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'celloza',
		repo: 'porthole',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/celloza/porthole/releases/download/{github.rawTag}/Porthole-{version}-arm64.msi',
		'https://github.com/celloza/porthole/releases/download/{github.rawTag}/Porthole-{version}-x64.msi',
	],
});
