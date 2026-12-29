export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.amazondcv.com/',
		regex: /nice-dcv-session-manager-agent-x64-Release-(\d+(?:[._]\d+)+)-920\.msi/i,
	},
	urls: [
		'https://d1uj6qtbmh3dt5.cloudfront.net/{version}/SessionManagerAgents/nice-dcv-session-manager-agent-x64-Release-{version}-920.msi',
	],
});
