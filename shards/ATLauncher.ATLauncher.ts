export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://atlauncher.com/download/exe-setup'],
		regex: /\/ATLauncher-setup-(\d+(?:\.\d+)+)\.exe$/i,
	},
});
