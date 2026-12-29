export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mpi.nl/tools/elan/docs/manual/Sec_Recent_changes_to_this_manual.html',
		regex: /\s*<\/p><p>\d+-\d+-\d+:\s*updates\s*for\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.mpi.nl/tools/elan/ELAN_{version|.|-}_win.msi'],
});
