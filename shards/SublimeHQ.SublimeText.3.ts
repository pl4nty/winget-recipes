export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sublimetext.com/3',
		regex: /<h3>(?<version>\d+(?:\.\d+)+) \(Build (?<build>\d+)\)<\/h3>/i,
	},
	urls: [
		'https://download.sublimetext.com/Sublime%20Text%20Build%20{captures.build}%20x64%20Setup.exe',
		'https://download.sublimetext.com/Sublime%20Text%20Build%20{captures.build}%20Setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sublimetext.com/3',
	},
});
