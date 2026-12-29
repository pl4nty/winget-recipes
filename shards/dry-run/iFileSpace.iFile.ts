export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ifile.space/download',
		regex: /ileversion">(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.ifile.space/apps/ifile_windows_amd64_{version}.zip'],
});
