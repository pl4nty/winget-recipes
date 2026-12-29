function cPartnerSystemhausGmbH(page: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [`https://download.c-partner.com/WinGet/${page}.zip`],
			regex: new RegExp(String.raw`^(\d+(?:\.\d+)+)\/${page}\.zip$`, 'i'),
		},
		urls: [`https://download.c-partner.com/WinGet/{version}/${page}.zip`],
	});
}

export default {
	'C-PartnerSystemhausGmbH.DocuToolbox': cPartnerSystemhausGmbH('DocuToolbox'),
	'C-PartnerSystemhausGmbH.QuickFinder': cPartnerSystemhausGmbH('QuickFinder'),
};
