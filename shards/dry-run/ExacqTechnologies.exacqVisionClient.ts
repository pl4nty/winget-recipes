export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.exacq.com/downloads/evFileInfo.txt',
		regex: /(?<build>[\d._]+)\/exacqVisionClient_(?<version>\d+(?:\.\d+)+)_x64\.msi/i,
	},
	urls: [
		'https://cdnpublic.exacq.com/{captures.build}/exacqVisionClient_{version}_x64.msi',
		'https://exacq.com/public/{captures.build}/exacqVisionClient_{version}_x64.exe',
	],
});
