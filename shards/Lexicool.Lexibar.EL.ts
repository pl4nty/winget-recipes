export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lexicool.com/lexibar-greek-special-keyboard-characters.asp',
		regex: /\(Version (?<version>\d+\.\d+[a-z]?) \(/i,
	},
	urls: ['https://downloads.lexicool.com/InstallLexibarEL.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.lexicool.com/lexibar-greek-special-keyboard-characters.asp',
	},
});
