export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'datalust',
		repo: 'seq-forwarder',
	},
	urls: [
		'https://github.com/datalust/seq-forwarder/releases/download/v{version}/seqfwd-{version}-win-x64.zip',
	],
});
