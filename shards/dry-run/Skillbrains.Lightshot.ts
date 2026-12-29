export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://updater.prntscr.com/getver/lightshot',
		path: 'update.0._attributes.version',
	},
	urls: ['https://updater.prntscr.com/builds/setup-lightshot-{version}.exe'],
});
