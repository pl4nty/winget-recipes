export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.jetbrains.com/fleet/launcher/windows_x64/launcher-1.9.221.exe'],
		regex: /launcher-(\d+(?:\.\d+)+)/i,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://youtrack.jetbrains.com/releaseNotes/FL?q=Included%20in%20builds:%20{version}',
	},
});
