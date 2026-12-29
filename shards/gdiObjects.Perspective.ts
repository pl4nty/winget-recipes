export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.gdiobjects.com/Files/PDWSInstall.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
