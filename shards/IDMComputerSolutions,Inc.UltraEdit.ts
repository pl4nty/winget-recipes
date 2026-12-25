export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://downloads.ultraedit.com/main/ue/win/ue_allinone.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_chinese_64.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_chinese_traditional_64.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_french_64.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_german_64.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_italian_64.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_japanese_64.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_korean_64.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_portuguese_64.exe',
		'https://downloads.ultraedit.com/main/ue/win/ue_spanish_64.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.ultraedit.com/main/ue/win/ue_allinone.exe',
		header: 'etag',
	},
});
