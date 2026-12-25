export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://dlassets-ssl.xboxlive.com/public/content/XboxInstaller/GamingRepairTool.exe'],
	state: {
		source: 'response-header',
		url: 'https://dlassets-ssl.xboxlive.com/public/content/XboxInstaller/GamingRepairTool.exe',
		header: 'etag',
	},
	replace: true,
});
