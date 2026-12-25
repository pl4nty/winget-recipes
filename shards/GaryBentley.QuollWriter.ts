export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://quollwriter.com/download/windows'],
		regex: /QuollWriter-windows-install-(\d+(?:\.\d+)+)\.exe$/i,
	},
});
