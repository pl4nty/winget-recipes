export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://help.graebert.com/en/articles/11070744-download-links-of-ares-commander-2026',
		regex:
			/files\.graebert\.com\/ares\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_C_2026_SP[\d.]+_[\d.]+_\d+)_x64\.exe/i,
	},
	version: '{captures.y}.{captures.sp}.{captures.b}',
	urls: ['https://files.graebert.com/ares/{captures.dir}/{captures.file}_x64.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://help.graebert.com/en/articles/11070080-ares-commander-2026-release-notes',
	},
});
