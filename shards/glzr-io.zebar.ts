export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'glzr-io',
		repo: 'zebar',
	},
	urls: [
		'https://github.com/glzr-io/zebar/releases/download/{github.rawTag}/zebar-v{version}-opt1-x64.msi',
		'https://github.com/glzr-io/zebar/releases/download/{github.rawTag}/zebar-v{version}-opt2-arm64.msi',
	],
});
