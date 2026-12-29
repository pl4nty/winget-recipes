export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://fastdownloads2.texthelp.com/equatio_desktop/version/index.html',
		regex:
			/\d+\.\d+,\d+\.\d+c\d+\.\d+,\d+\.\d+,\d+\.\d+,\d+\.\d+,\d+\.\d+,\d+\.\d+h\d+\.\d+c\d+\.\d+,\d+,(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://fastdownloads2.texthelp.com/equatio_desktop/installers/latest/windows/Equatio.exe',
	],
});
