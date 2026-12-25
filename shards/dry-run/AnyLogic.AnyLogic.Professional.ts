export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.anylogic.com/files/AnyLogicUpdate.xml',
		regex:
			/<URL>https:\/\/www\.anylogic\.com\/files\/anylogic-professional-(\d+(?:\.\d+)+)\.x86_64\.exe<\/URL>/i,
	},
	urls: ['https://www.anylogic.com/files/anylogic-professional-{version}.x86_64.exe'],
});
