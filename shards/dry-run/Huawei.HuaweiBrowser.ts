export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://consumer.huawei.com/content/dam/huawei-cbg-site/cn/mkt/mobileservices/browser/new-version/js/nav.js',
		regex: /exe\/HuaweiBrowser-(\d+(?:\.\d+)+)-signed\.exe/i,
	},
	urls: [
		'https://consumer.huawei.com/content/dam/huawei-cbg-site/cn/mkt/mobileservices/browser/exe/HuaweiBrowser-{version}-signed.exe',
		'https://consumer.huawei.com/content/dam/huawei-cbg-site/cn/mkt/mobileservices/browser/exe/HuaweiBrowser-{version}-arm64-signed.exe',
	],
});
