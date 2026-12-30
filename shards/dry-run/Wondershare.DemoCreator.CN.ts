export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=13164&version=1.0.0',
		regex: /<Version>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://cc-download.wondershare.cc/cbs_down/democreator_{version}_full13164.exe'],
});
