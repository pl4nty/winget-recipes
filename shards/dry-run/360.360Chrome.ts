export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://browser.360.cn/ee/',
		regex: /href="https:\/\/sedl\.360tpcdn\.com\/cse\/360cse_(\d+(?:\.\d+)+)\.exe"\s+id="loadnew"/i,
	},
	urls: ['https://sedl.360tpcdn.com/cse/360cse_{version}.exe'],
});
