export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'octelium',
		repo: 'octelium',
	},
	urls: [
		'https://github.com/octelium/octelium/releases/download/v{version}/octelium-{version}-amd64.msi',
		'https://github.com/octelium/octelium/releases/download/v{version}/octelium-{version}-arm64.msi',
	],
});
