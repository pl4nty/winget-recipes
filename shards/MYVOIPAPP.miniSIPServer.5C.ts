export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.myvoipapp.com/download/index.html',
		regex: /miniSIPServer V(?<major>\d+) \(build (?<build>\d{8})\)/i,
	},
	version: '{captures.major}.0.{captures.build}',
	urls: [
		{
			url: 'https://www.myvoipapp.com/download/mss_v{captures.major}/mss_v{captures.major}_u5.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
