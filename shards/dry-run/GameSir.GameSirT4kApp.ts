export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xiaoji.com/page/version_list',
		regex: /download\/GameSir-T4k-App-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://xjdl.bigeyes.com/download/GameSir-T4k-App-Setup-{version}.exe'],
});
