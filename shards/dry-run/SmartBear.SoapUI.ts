export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://dl.eviware.com/version-update/soapui-updates-os.xml',
		path: 'updateDescriptor.0.entry.0._attributes.newVersion',
	},
	urls: ['https://dl.eviware.com/soapuios/{version}/SoapUI-x64-{version}.exe'],
});
