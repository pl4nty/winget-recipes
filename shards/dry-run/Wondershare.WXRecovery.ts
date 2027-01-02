export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=7546&version=1.0.0',
		regex: /<Version>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://cc-download.wondershare.cc/cbs_down/wxrecovery_{version}_full7546.exe'],
});
