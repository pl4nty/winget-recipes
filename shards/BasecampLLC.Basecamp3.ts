export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://bc3-desktop.s3.amazonaws.com/windows/basecamp3setup.exe'],
	state: { source: 'value', value: '{version}' },
});
