export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.raxsoft.com/raxccm/software.php',
		regex: /AOL Removal Tool v(\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://www.raxsoft.com/raxccm/media/exe/AOLRemovalTool_{version|.|}.zip',
			nestedInstallerMatches: ['REMAOL'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.raxsoft.com/raxccm/software_app.php?progid=1',
	},
});
