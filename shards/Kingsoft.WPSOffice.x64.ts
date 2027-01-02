export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://plus.wps.cn/ops/opsd/api/v1/policy?window_key=wps365_download_pc_muti',
		regex: /WPS365_office_(?<version>\d+(?:\.\d+)+\.(?<build>\d+))_xiezuo_[\d.]+_x64_/i,
	},
	urls: ['https://official-package.wpscdn.cn/wps/download/WPS_Setup_x64_{captures.build}.exe'],
});
