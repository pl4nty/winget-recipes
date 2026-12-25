export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aivoice.baidu.com/logi/baiduvoicewin'],
		regex: /\/BaiduSpeechInput_(\d+(?:\.\d+)+)\.exe$/i,
	},
});
