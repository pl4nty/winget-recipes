export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pitkrew.app/en/report-bug',
		regex: /="off"\s*placeholder="e\.g\.\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://pitkrew.app/api/downloads/v{version}/PitKrew_{version}_x64-setup.exe'],
});
