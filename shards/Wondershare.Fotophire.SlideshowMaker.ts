export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=4583&version=1.0.0',
		regex: /<Version>(\d+(?:\.\d+)+)<\/Version>/,
	},
	urls: ['https://download.wondershare.com/cbs_down/fotophire-slideshow-maker_full4583.exe'],
});
