export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.secure-exchanges.com/downloads',
		regex: /\/installer\/SEOASF\/SecureExchangesOASF-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://www.secure-exchanges.com/installer/SEOASF/SecureExchangesOASF-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.secure-exchanges.com/digital-signature.aspx',
	},
});
