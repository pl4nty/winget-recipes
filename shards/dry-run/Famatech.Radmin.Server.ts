export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.radmin.com/download/',
		regex: /(?<file>Radmin_Server_(?<version>\d+(?:\.\d+)+))_EN\.msi/i,
	},
	urls: ['https://download.radmin.com/download/files/{captures.file}_ML.msi'],
});
