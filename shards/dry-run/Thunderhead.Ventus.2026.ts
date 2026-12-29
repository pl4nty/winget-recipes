export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thunderheadeng.com/release-notes/ventus/',
		regex: /Latest Version: 20(?<version>(?<year>26)\.(?<minor>\d+)\.\d{4})/i,
	},
	urls: ['https://www.thunderheadeng.net/releases/Ventus-20{version|.|-}-x64-en.msi'],
});
