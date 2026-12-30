export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=14204&version=1.0.0',
		regex: /<Version>(18(?:\.\d+)+)</i,
	},
	urls: ['https://download.wondershare.com/cbs_down/uniconverter_64bit_{version}_full14204.exe'],
});
