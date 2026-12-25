export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.zarastudio.es/en/downloads/',
		regex: /ZaraRadio (?<version>\d+(?:\.\d+)+) Free Edition/i,
	},
	urls: ['https://www.zarastudio.es/zararadiofr/ZaraRadioFreeEdition.exe'],
});
