export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pixso.cn/download/',
		regex:
			/https:\/\/pixso-cms-prod\.obs\.cn-east-3\.myhuaweicloud\.com\/packages\/download\/font\/PixsoLocalFontSetup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://pixso-cms-prod.obs.cn-east-3.myhuaweicloud.com/packages/download/font/PixsoLocalFontSetup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
