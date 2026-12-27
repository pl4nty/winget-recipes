export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://desktop.backyard.ai/download/win32'],
		regex: /Backyard\.AI-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
});
