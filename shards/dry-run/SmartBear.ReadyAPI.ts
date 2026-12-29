export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://dl.eviware.com/version-update/readyapi-updates.xml',
		path: 'updateDescriptor.0.entry.0._attributes.newVersion',
	},
	urls: ['https://dl.eviware.com/ready-api/{version}/ReadyAPI-x64-{version}.exe'],
});
