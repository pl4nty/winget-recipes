export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'laurentvv',
		repo: 'strata',
	},
	urls: [
		'https://github.com/laurentvv/strata/releases/download/v{version}/strata-v{version}-windows-x64.msi',
	],
});
