export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.revouninstaller.com/version-history/',
		regex: /">\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://revouninstaller.b-cdn.net/ruf{version|.|}/revosetup.exe'],
});
