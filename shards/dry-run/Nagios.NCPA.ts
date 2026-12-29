export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://assets.nagios.com/downloads/ncpa3/',
		regex: /ncpa-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://assets.nagios.com/downloads/ncpa3/ncpa-{version}.exe'],
});
