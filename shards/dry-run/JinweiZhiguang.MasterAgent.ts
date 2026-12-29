export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mastergo.com/api/v1/config',
		regex: /fontMac\\":\\"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://static.mastergo.com/plugins/master-agent/windows/MasterAgentInstall-{version}.exe',
	],
});
