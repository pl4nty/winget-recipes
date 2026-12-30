export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cat.wisedu.com/%e6%9c%8d%e5%8a%a1/%e5%ae%a2%e6%88%b7%e7%ab%af%e4%b8%8b%e8%bd%bd/',
		regex: /counselor-client\/辅导猫_(\d+(?:\.\d+)+)_Setup\.exe/i,
	},
	urls: ['https://wecres.campusphere.net/counselor-client/辅导猫_{version}_Setup.exe'],
});
