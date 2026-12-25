export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://saas.browser.360.net/index/downPackage?os=windows'],
		regex: /\/360ent_(\d+(?:\.\d+){3})_x86\.exe$/i,
	},
});
