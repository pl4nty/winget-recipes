export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'octelium',
		repo: 'octelium',
	},
	urls: [
		'https://github.com/octelium/octelium/releases/download/v{version}/octops-{version}-amd64.msi',
		'https://github.com/octelium/octelium/releases/download/v{version}/octops-{version}-arm64.msi',
	],
});
