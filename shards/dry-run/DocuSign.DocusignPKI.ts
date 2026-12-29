export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.docusign.net/Signing/applet/new/DocuSignPKI.exe'],
});
