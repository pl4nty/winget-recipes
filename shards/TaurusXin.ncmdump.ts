export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'taurusxin',
		repo: 'ncmdump',
	},
	urls: [
		'https://github.com/taurusxin/ncmdump/releases/download/{version}/ncmdump-{version}-windows-amd64.zip',
	],
});
