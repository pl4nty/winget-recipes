export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.kuaishouzt.com/rest/zt/appsupport/checkupgrade?appver=0.0.0.0&kpn=ACFUN_APP.LIVE.PC&kpf=WINDOWS_PC',
		path: 'releaseInfo.version',
	},
	urls: [
		{
			url: 'https://cdn.aixifan.com/downloads/AcFunVirtualTool_V{version}_d3e156.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
