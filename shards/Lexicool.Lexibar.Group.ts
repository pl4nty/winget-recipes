function lexibar(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.lexicool.com/lexibar-${page}-special-keyboard-characters.asp`,
			regex: /\(Version (?<version>\d+\.\d+[a-z]?) \(/i,
		},
		urls: [`https://downloads.lexicool.com/${file}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.lexicool.com/lexibar-${page}-special-keyboard-characters.asp`,
		},
	});
}

export default {
	'Lexicool.Lexibar.EL': lexibar('greek', 'InstallLexibarEL'),
	'Lexicool.Lexibar.RU': lexibar('russian', 'InstallLexibarRU'),
};
