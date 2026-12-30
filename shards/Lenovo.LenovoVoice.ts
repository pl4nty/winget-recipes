export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://lva.lenovo.com.cn/js/downclick.js?t=20221130',
		regex: /LenovoVoice_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://filedownload.lenovo.com/dtsw/LVA/Packages/LenovoVoice_{version}.exe'],
});
