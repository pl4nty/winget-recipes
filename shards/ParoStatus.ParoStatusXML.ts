export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://downloads.parostatus.de/',
		regex: /<Key>releases\/(\d+(?:\.\d+)+)\/Setup_x\.\d+(?:\.\d+)+\.exe<\/Key>/i,
	},
	urls: ['https://downloads.parostatus.de/releases/{version}/Setup_x.{version}.exe'],
});
