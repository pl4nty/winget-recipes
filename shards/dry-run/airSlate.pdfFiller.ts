export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://cdn.pdffiller.com/desktop-win/pdfFiller-appcast.xml',
		path: 'item.0.version.0',
	},
	urls: ['item.0.url.0'],
});
