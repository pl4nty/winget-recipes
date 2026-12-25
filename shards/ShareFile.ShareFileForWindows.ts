export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://dl.sharefile.com/sfwin-msi/'],
		method: 'head',
		regex: /ShareFileForWindows_x64_v(?<version>\d+(?:\.\d+)+)\.msi$/i,
	},
	urls: ['https://dl.sharefile.com/sfwin-msi/ShareFileForWindows_x64_v{version}.msi'],
});
