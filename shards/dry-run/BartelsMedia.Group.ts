function bartelsMedia(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.${page}.com/download/changelog/`,
			regex: /<tbody><tr><td>\d{1,2}\/\d{1,2}\/\d{4}<td>(\d+(?:\.\d+)+)<td>/i,
		},
		releaseNotes: {
			releaseNotesUrl: `https://www.${page}.com/download/changelog/`,
		},
		urls: [`https://www.${page}.com/${file}.exe`],
	});
}

export default {
	'BartelsMedia.PhraseExpress': bartelsMedia('phraseexpress', 'PhraseExpressSetup'),
	'BartelsMedia.ShareMouse': bartelsMedia('sharemouse', 'ShareMouseSetup'),
};
