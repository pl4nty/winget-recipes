export default defineShard({
	strategy: 'xml',
	version: {
		source: 'product',
	},
	xml: {
		url: 'https://www.pvsyst.com/download/versions/english.xml',
		path: 'releases.0.release.0.url.0',
	},
	urls: ['releases.0.release.0.url.0'],
});
