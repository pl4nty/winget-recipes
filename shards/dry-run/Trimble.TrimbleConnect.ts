export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.trimble.com/download-trimble-connect'],
		regex: /TrimbleConnectSetup-(\d+(?:\.\d+)+)/i,
	},
});
