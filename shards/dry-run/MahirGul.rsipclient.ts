export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mahirgul',
		repo: 'rsipclient',
	},
	urls: [
		'https://github.com/mahirgul/rsipclient/releases/download/v{version}/rsipclient-windows-x86_64.exe',
	],
});
