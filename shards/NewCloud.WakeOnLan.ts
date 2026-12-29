export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.newcloud.cn/downloads/',
		regex: /newcloud_wakeonlan_ver(?<version>(?<major>\d+)\.(?<minor>\d)(?<patch>\d+))\.zip/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}',
	urls: ['http://www.newcloud.cn/downloads/newcloud_wakeonlan_ver{version}.zip'],
});
