export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.huaweicloud.com/product/officeace/download.html',
		regex: /OfficeAce-(\d+(?:\.\d+)+)-windows-x64-setup\.exe/i,
	},
	urls: [
		'https://res-static.hc-cdn.cn/cloudbu-site/china/zh-cn/OfficeAce/OfficeAce-{version}-windows-x64-setup.exe',
	],
});
