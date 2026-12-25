export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oo-software.com/en/download',
		regex:
			/\/download\/current\/oosafeerasepro"[^>]*>[^<]*<\/a><\/span><span class="downloads__build"[^>]*>Version (\d+(?:\.\d+)+)</i,
	},
	urls: [
		'https://package.oo-software.com/winget/safeerase/{version}/oosafeerase_{version}_pro_eng_x64.msi',
		'https://package.oo-software.com/winget/safeerase/{version}/oosafeerase_{version}_pro_deu_x64.msi',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.oo-software.com/en/safeerase-hard-drive-data-secure-deletion/changelog',
	},
});
