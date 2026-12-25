export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tj-smith47',
		repo: 'cfgd',
	},
	urls: [
		'https://github.com/tj-smith47/cfgd/releases/download/v{version}/cfgd-{version}-windows-arm64.zip',
		'https://github.com/tj-smith47/cfgd/releases/download/v{version}/cfgd-{version}-windows-amd64.zip',
	],
});
