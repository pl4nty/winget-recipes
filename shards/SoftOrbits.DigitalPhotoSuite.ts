export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://softorbits.sfo2.digitaloceanspaces.com/files/DigitalPhotoSuite.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
