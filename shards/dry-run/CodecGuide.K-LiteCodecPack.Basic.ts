export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://codecguide.com/changelogs_basic.htm',
		regex: /><h\d+>Changelog\s*\d+\.\d+\.\d+\s*to\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://files2.codecguide.com/K-Lite_Codec_Pack_{version|.|}_Basic.exe'],
});
