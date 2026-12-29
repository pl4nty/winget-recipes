export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://www.timeclockwizard.com/feed',
		path: 'rss.0._attributes.version',
	},
	urls: ['https://apps.timeclockwizard.com/Login/ImageDownload?name=Windows64'],
	replace: true,
});
