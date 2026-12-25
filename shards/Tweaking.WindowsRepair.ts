export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tweaking.com/features/windows-repair-all-in-one/',
		regex:
			/(?<version>\d+\.\d+\.\d+)(?:\s|&nbsp;|<[^>]+>)*(?:&ndash;|&#8211;|–|-)(?:\s|&nbsp;|<[^>]+>)*For all versions of Windows/i,
	},
	urls: ['https://www.tweaking.com/files/setups/tweaking.com_windows_repair_aio_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.tweaking.com/features/windows-repair-all-in-one/',
	},
	replace: true,
});
