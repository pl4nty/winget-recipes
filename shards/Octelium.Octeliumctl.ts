export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'octelium',
		repo: 'octelium',
	},
	urls: [
		'https://github.com/octelium/octelium/releases/download/v{version}/octeliumctl-{version}-amd64.msi',
		'https://github.com/octelium/octelium/releases/download/v{version}/octeliumctl-{version}-arm64.msi',
	],
});
