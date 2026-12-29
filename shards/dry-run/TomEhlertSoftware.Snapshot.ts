export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['http://www.drivesnapshot.de/download/setup.exe'],
});
