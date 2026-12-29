export default defineShard({
	strategy: 'json',
	version: '{version}.0',
	json: {
		url: 'https://innovfile.eastmoney.com/innovfile/prd/pcversionCfg.json',
		path: 'win',
	},
	urls: ['https://choice-app.eastmoney.com/choice/OfflinePackage/ChoiceSetup_win_x86.exe'],
});
