export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://antibody-software.com/files/WizFileversion.php',
		regex: /[\r\n]VERSION=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://antibody-software.com/files/wizfile_{version|.|_}_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://antibody-software.com/wizfile/whats-new',
	},
});
