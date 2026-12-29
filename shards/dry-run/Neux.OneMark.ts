export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://onemark.neux.studio/',
		regex: /onemark\/OneMarkSetup\.(\d+(?:_\d+)+)\.msi/i,
	},
	urls: [
		'https://onemarkcdn.ppj.io/onemark/OneMarkSetup.{version}.msi',
		'https://onemarkcdn.ppj.io/onemark/OneMarkSetupX64.{version}.msi',
		'https://cdn.neuxlab.cn/onemark/OneMarkSetup.{version}.msi',
		'https://cdn.neuxlab.cn/onemark/OneMarkSetupX64.{version}.msi',
	],
});
