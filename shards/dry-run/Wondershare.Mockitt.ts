export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=8040&version=1.0.0',
		regex: /<Version>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://download.wondershare.com/cbs_down/mockitt_full8040.exe'],
});
