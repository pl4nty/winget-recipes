export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://www.wind.com.cn/windftp/version.xml',
		path: 'WFTVersionDate.0.WFTWin.0.Version.0',
	},
	urls: [
		'https://d-cdn.wind.com.cn/windnet/WFT_Setup_ENU.msi',
		'https://d-cdn.wind.com.cn/windnet/WFT_Setup_CHS.msi',
	],
});
