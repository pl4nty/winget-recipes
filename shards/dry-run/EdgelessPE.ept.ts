export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EdgelessPE',
		repo: 'ept',
	},
	urls: [
		'https://github.com/EdgelessPE/ept/releases/download/v{version}/ept-{version}-windows-x64.zip',
	],
});
