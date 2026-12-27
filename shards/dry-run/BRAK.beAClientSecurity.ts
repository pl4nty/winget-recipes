export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://installer.bea-brak.de/cs/installation/1/updates.xml',
		regex: /fileName="beAClientSecurity-Installation\.exe" newVersion="(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://installer.bea-brak.de/cs/installation/1/beAClientSecurity-Installation.exe'],
});
