export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://docs.omnissa.com/bundle/intelligent-hub-windows-rn/page/ws1-intelligent-hub-windows-rn.html',
		regex: /\s*Hub\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://packages.omnissa.com/wsone/AirwatchAgent.msi',
		'https://packages.omnissa.com/wsone/AirWatchAgentarm64.msi',
	],
});
