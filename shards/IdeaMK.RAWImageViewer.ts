export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://cr2viewer.com/rawimageviewersetup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
