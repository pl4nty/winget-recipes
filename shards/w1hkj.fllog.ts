export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.w1hkj.org/files/fllog/',
		regex: /fllog-(\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: ['https://www.w1hkj.org/files/fllog/fllog-{version}_setup.exe'],
});
