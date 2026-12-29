export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'display',
	},
	redirectMatch: {
		url: ['https://download.crashplan.com/installs/agent/latest-win64.msi'],
		regex: /CrashPlan_(\d+(?:[._-]\d+)*)/i,
		maxRedirects: 2,
	},
});
