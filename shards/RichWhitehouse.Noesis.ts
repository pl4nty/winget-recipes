export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.richwhitehouse.com/index.php?content=inc_projects.php',
		regex: /filemirror=noesisv(\d+)\.zip/i,
	},
	urls: [
		{
			url: 'https://www.richwhitehouse.com/filemirror/noesisv{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['Noesis.exe'],
		},
		{
			url: 'https://www.richwhitehouse.com/filemirror/noesisv{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['Noesis64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.richwhitehouse.com/index.php?content=inc_projects.php',
	},
});
