export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ibis.nl/downloads',
		regex:
			/\/Bouw\/IbisCalculerenVoorBouw_Setup_x64\.exe[^"']*["'][^>]*>\s*Ibis Calculeren voor Bouw setup versie(?:\s|&nbsp;|<[^>]+>)*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.ibis.nl/hubfs/Downloads%20ibis.nl%20en%20ibis.be/Bouw/IbisCalculerenVoorBouw_Setup_x64.exe',
	],
});
