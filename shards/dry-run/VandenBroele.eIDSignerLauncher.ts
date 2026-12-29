export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.esignflow.be/eID-Signer',
		regex: /<strong>TLS\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://apps.vandenbroele.be/eidsigner/Releases/nl/eIDSigner.msi'],
});
