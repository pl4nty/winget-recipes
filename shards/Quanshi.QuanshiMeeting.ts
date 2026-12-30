export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dlpkg.quanshi.com/download/v2/G-Net_MeetNow_Setup.exe'],
	state: { source: 'value', value: '{version}' },
});
