export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'datalust',
		repo: 'seqcli',
	},
	urls: [
		'https://github.com/datalust/seqcli/releases/download/v{version}/seqcli-{version}-win-x64.zip',
	],
});
