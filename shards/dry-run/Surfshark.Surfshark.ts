export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://downloads.surfshark.com/windows/meta/update.xml',
		regex: /(\d+(?:\.\d+)+)\/SurfsharkSetup\.exe/i,
	},
	urls: ['https://downloads2.surfshark.com/windows/stable64/{version}/SurfsharkSetup.exe'],
});
