export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.yunzhijia.com/mixed/cloudhubx/win32_ia32/update.json',
		regex: /CloudHubXSetup_ia32_(?<version>\d+(?:\.\d+)+)_(?<build>\d+)\.exe/i,
	},
	urls: [
		'https://res.yunzhijia.com/mixed/cloudhubx/win32_ia32/CloudHubXSetup_ia32_{version}_{captures.build}.exe',
	],
});
