export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://files.ia.net/writer/windows/update.xml',
		path: 'item.0.version.0',
	},
	urls: ['{data.item.0.url.0}'],
});
