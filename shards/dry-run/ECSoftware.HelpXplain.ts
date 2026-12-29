export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.helpandmanual.com/download/helpxplain-setup.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: ['https://www.helpandmanual.com/download/helpxplain-setup-v{version|.|}.exe'],
});
