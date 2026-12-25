export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.w1hkj.org/files/flwkey/',
		regex: /flwkey-(\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: ['https://www.w1hkj.org/files/flwkey/flwkey-{version}_setup.exe'],
});
