export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pan.baidu.com/disk/cmsdata?clienttype=0&app_id=250528&web=1&do=client',
		regex: /BaiduNetdisk_(?<version>\d+\.\d+\.\d+)\.(?<build>\d+)\.exe/i,
	},
	urls: [
		'https://issuepcdn.baidupcs.com/issue/netdisk/yunguanjia/BaiduNetdisk_{version}.{captures.build}.exe',
		'https://issuepcdn.baidupcs.com/issue/netdisk/yunguanjia/x64/BaiduNetdisk_{version}.{captures.build}_x64.exe',
	],
});
