export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://e.seewo.com/',
		regex: /SeewoFileTransfer_(?<version>\d+(?:\.\d+)+)\((?<build>\d+)\)\.exe/i,
	},
	urls: [
		{
			url: 'https://imlizhi-store-https.seewo.com/SeewoFileTransfer_{version}({captures.build}).exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
