export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://hidemyshare.site/download'],
		regex: /\/HideMyShare-Setup-(\d+(?:\.\d+)+)\.exe$/i,
	},
});
