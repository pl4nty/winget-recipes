export default defineShard({
	strategy: 'appinstaller',
	appinstaller: {
		url: 'https://aka.ms/windbg/download',
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://learn.microsoft.com/windows-hardware/drivers/debuggercmds/windbg-release-notes',
	},
});
