export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://docs.delinea.com/online-help/privilege-manager/install/sw-downloads.htm',
		regex: /PMAgents_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://tmsnuget.thycotic.com/software/Agents/PMAgents_{version}.exe'],
});
