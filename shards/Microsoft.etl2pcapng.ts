export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'etl2pcapng',
	},
	urls: ['https://github.com/microsoft/etl2pcapng/releases/download/v{version}/etl2pcapng.exe'],
});
