export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hin.ch/de/info/download.cfm',
		regex: /HINClient_(\d+(?:\.\d+)+)-0\.exe/i,
	},
	urls: ['https://cdn.hin.ch/hinclient/distribution/win32/HINClient_{version}-0.exe'],
});
