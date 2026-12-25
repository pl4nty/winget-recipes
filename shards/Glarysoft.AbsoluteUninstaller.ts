export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.glarysoft.com/absolute-uninstaller/',
		regex: /<span class="au_index_ver">(\d+(?:\.\d+)+)<\/span>/i,
	},
	urls: ['https://download.glarysoft.com/ausetup.exe'],
});
