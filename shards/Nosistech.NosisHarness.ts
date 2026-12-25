export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nosistech',
		repo: 'nosis-harness',
	},
	urls: [
		'https://github.com/nosistech/nosis-harness/releases/download/v{version}/nh-{version}-windows-x64.zip',
	],
});
