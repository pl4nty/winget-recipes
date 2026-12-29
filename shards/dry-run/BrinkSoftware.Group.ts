function ibisCalculerenVoor(regex: RegExp, folder: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.ibis.nl/downloads',
			regex,
		},
		urls: [
			`https://www.ibis.nl/hubfs/Downloads%20ibis.nl%20en%20ibis.be/${folder}/${file}_Setup_x64.exe`,
		],
	});
}

export default {
	'BrinkSoftware.IbisCalculerenVoorBouw': ibisCalculerenVoor(
		/\/Bouw\/IbisCalculerenVoorBouw_Setup_x64\.exe[^"']*["'][^>]*>\s*Ibis Calculeren voor Bouw setup versie(?:\s|&nbsp;|<[^>]+>)*(\d+(?:\.\d+)+)/i,
		'Bouw',
		'IbisCalculerenVoorBouw',
	),
	'BrinkSoftware.IbisCalculerenVoorInstallatie': ibisCalculerenVoor(
		/\/Installatietechniek\/IbisCalculerenVoorInstallatie_Setup_x64\.exe[^"']*["'][^>]*>\s*Ibis Calculeren voor Installatietechniek setup versie(?:\s|&nbsp;|<[^>]+>)*(\d+(?:\.\d+)+)/i,
		'Installatietechniek',
		'IbisCalculerenVoorInstallatie',
	),
};
