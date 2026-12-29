export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ibis.nl/downloads',
		regex:
			/\/Installatietechniek\/IbisCalculerenVoorInstallatie_Setup_x64\.exe[^"']*["'][^>]*>\s*Ibis Calculeren voor Installatietechniek setup versie(?:\s|&nbsp;|<[^>]+>)*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.ibis.nl/hubfs/Downloads%20ibis.nl%20en%20ibis.be/Installatietechniek/IbisCalculerenVoorInstallatie_Setup_x64.exe',
	],
});
