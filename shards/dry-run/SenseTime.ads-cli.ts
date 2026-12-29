export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sensecore.cn/help/docs/cloud-foundation/storage/ads',
		regex: /><p>最新版本（v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://quark.aoss.cn-sh-01.sensecoreapi-oss.cn/ads-cli/release/v{version}/ads-cli.exe'],
});
