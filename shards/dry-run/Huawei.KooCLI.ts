export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cn-north-4-hdn-koocli.obs.cn-north-4.myhuaweicloud.com/cli/latest/version.txt',
		regex: /(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://cn-north-4-hdn-koocli.obs.cn-north-4.myhuaweicloud.com/cli/{version}/huaweicloud-cli-windows-amd64.zip',
	],
});
