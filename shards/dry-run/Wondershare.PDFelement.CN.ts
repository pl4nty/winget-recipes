export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=5387&version=1.0.0',
		regex: /<Version>(\d+(?:\.\d+)+)</i,
	},
	urls: [
		{
			url: 'https://cc-download.wondershare.cc/cbs_down/pdfelement_64bit_{version}_full5387.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://cc-download.wondershare.cc/cbs_down/pdfelement_{version}_full5387.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
