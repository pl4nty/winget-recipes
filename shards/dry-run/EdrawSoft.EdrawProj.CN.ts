export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=5376&version=1.0.0',
		regex: /<Version>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://cc-download.edrawsoft.cn/cbs_down/edrawproj_cn_{version}_full5376.exe'],
});
