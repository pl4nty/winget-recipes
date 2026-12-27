export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ibis.nl/downloads-0',
		regex:
			/\/Infra\/IbisVoorInfra_Setup_x64\.exe[^"']*["'][^>]*>\s*Ibis voor Infra setup versie (\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.ibis.nl/hubfs/Downloads%20ibis.nl%20en%20ibis.be/Infra/IbisVoorInfra_Setup_x64.exe?hsLang=nl',
	],
});
