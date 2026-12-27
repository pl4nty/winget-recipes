export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://belfiusweb.belfius.be/F2CRenderingBelfiusWeb/GEPAResource/technology=ng1/gef0.gef1.gegn.LogonInput.diamlxscreen.json?resourceType=appl&locale=en_GB',
		regex:
			/BelfiusConnector-x86\.msi\?resourceType=binaries&(?:amp;)?ext=\.msi&(?:amp;)?version=(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://belfiusweb.belfius.be/F2CRenderingBelfiusWeb/GEPAResource/BelfiusConnector-x86.msi?resourceType=binaries&ext=.msi&version={version}',
		'https://belfiusweb.belfius.be/F2CRenderingBelfiusWeb/GEPAResource/BelfiusConnector-x64.msi?resourceType=binaries&ext=.msi&version={version}',
	],
});
