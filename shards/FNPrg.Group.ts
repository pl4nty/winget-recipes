function fnPrg(page: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.fnprg.com/${page}/dl/Release.txt`,
			regex: /(\d+\.\d+) - [A-Z][a-z]+ \d+, \d{4}/i,
		},
		urls: [`https://www.fnprg.com/${page}/dl_prg/${page}_setup.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.fnprg.com/${page}/dl/Release.txt`,
		},
	});
}

export default {
	'FNPrg.BookCAT': fnPrg('bookcat'),
	'FNPrg.CATraxx': fnPrg('catraxx'),
	'FNPrg.CATVids': fnPrg('catvids'),
};
