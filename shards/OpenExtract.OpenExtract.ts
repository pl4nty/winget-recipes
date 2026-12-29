export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charleswest775',
		repo: 'openextract',
	},
	urls: [
		'https://github.com/charleswest775/openextract/releases/download/v{version}/OpenExtract-Setup-{version}.exe',
	],
});
