export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.babblevoice.com/files/',
		regex: /href=["']bv_desktop_(\d+(?:\.\d+)+)\.exe["']/i,
	},
	urls: ['https://www.babblevoice.com/files/bv_desktop_{version}.exe'],
});
