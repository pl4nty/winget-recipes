export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.w1hkj.org/files/flmsg/',
		regex: /flmsg-(\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: ['https://www.w1hkj.org/files/flmsg/flmsg-{version}_setup.exe'],
});
