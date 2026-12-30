export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://qidian.qq.com/store/qd_interface/Download.php?FType=0',
		regex: /QiDian(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://dldir1v6.qq.com/qqfile/crm/qidian/QiDian{version}.exe'],
});
