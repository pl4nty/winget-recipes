export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.graebert.com/getaresmechanicalforwin64'],
		regex:
			/\/aresmechanical\/(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+)\/ARES_M_2027_SP[\d.]+_[\d.]+_\d+_x64\.exe$/i,
	},
	version: '{captures.y}.{captures.sp}.{captures.b}',
	releaseNotes: {
		releaseNotesUrl: 'https://help.graebert.com/en/collections/3612689-release-notes',
	},
});
