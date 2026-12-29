export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bowerbird.gallery/releases/',
		regex: /<h\d+\s*id="\d+">(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.bowerbird.gallery/Bowerbird-{version}-windows.exe'],
});
