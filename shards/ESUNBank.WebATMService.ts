export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://netbank.esunbank.com.tw/webatm/assets/ActiveX/ESUNATM_ServiceInstallUI.exe'],
	state: {
		source: 'response-header',
		url: 'https://netbank.esunbank.com.tw/webatm/assets/ActiveX/ESUNATM_ServiceInstallUI.exe',
		header: 'last-modified',
	},
	replace: true,
});
