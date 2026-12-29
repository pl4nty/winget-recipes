export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://app.gitbutler.com/downloads/release/windows/x86_64/msi'],
		regex: /releases\/release\/(\d+(?:\.\d+)+)/i,
	},
});
