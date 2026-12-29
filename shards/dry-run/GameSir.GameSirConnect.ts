export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xiaoji.com/page/version_list',
		regex: /download\/GameSir-Connect-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://xjdl.bigeyes.com/download/GameSir-Connect-Setup-{version}.exe'],
});
