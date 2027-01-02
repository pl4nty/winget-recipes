export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=5373&version=1.0.0',
		regex: /<Version>(\d+\.\d+(?:\.[1-9]\d*)?)/i,
	},
	urls: ['https://download.edrawsoft.com/cbs_down/orgchartcreator_full5373.exe'],
});
