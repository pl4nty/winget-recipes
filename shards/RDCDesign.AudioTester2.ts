export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://updates.rdcdesign.com/audiotester/v2/pad.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: ['https://updates.rdcdesign.com/audiotester/v2/setup/audiotester2-setup-{version}.exe'],
});
