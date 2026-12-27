export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://go.microsoft.com/fwlink/?linkid=2195164',
			'https://go.microsoft.com/fwlink/?linkid=2195278',
			'https://go.microsoft.com/fwlink/?linkid=2195438',
		],
		regex:
			/\/installer\/v2\/(\d+(?:\.\d+)+)\/Microsoft\.OutlookForWindows_(?:x64|x86|arm64)\.msix/i,
	},
});
