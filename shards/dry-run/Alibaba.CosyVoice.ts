export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://cosyvoice.org.cn/redirect?key=windows'],
		regex: /\/CosyVoice-(\d+(?:\.\d+)+)-\d+-x64\.exe$/i,
	},
});
