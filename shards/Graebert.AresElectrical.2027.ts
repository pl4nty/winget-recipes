export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.graebert.com/getareselectrical'],
		regex:
			/\/areselectrical\/(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+)\/ARES_E_2027_SP[\d.]+_[\d.]+_\d+_x64\.exe$/i,
	},
	version: '{captures.y}.{captures.sp}.{captures.b}',
	releaseNotes: {
		releaseNotesUrl:
			'https://help.graebert.com/en/articles/14552009-ares-electrical-2027-release-notes',
	},
});
