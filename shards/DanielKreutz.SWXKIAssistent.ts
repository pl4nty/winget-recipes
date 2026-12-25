export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kreutzweb.de/ki-assistent.html',
		regex: /<strong>Datei:<\/strong>\s*KI-Assistent-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://kreutzweb.de/dl/KI-Assistent-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://kreutzweb.de/ki-assistent.html',
	},
});
