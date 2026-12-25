export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lexicool.com/lexibar-russian-special-keyboard-characters.asp',
		regex: /\(Version (?<version>\d+\.\d+[a-z]?) \(/i,
	},
	urls: ['https://downloads.lexicool.com/InstallLexibarRU.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.lexicool.com/lexibar-russian-special-keyboard-characters.asp',
	},
});
