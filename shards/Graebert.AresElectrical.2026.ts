export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://help.graebert.com/en/articles/11099173-download-links-of-ares-electrical-2026',
		regex:
			/files\.graebert\.com\/areselectrical\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_E_2026_SP[\d.]+_[\d.]+_\d+)_x64\.exe/i,
	},
	version: '{captures.y}.{captures.sp}.{captures.b}',
	urls: ['https://files.graebert.com/areselectrical/{captures.dir}/{captures.file}_x64.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://help.graebert.com/en/articles/11099151-ares-electrical-2026-release-notes',
	},
});
