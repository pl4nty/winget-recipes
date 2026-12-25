export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://clientservices.logos.com/update/v1/feed/logos9/stable.xml',
		path: 'feed.0.entry.0.logos:version.0',
	},
	version: {
		source: 'display',
	},
	urls: ['https://downloads.logoscdn.com/LBS9/Installer/{version}/Logos-x64.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
