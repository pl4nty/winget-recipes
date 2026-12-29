export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://freepdf.ch/versionshinweise.html',
		regex: /<p>Wie\s*in\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://freepdf.ch/download/{version}/freePDF.ch_{version}_x64_de-DE.msi',
		'https://freepdf.ch/download/{version}/freePDF.ch_{version}_x64-setup.exe',
	],
	releaseNotes: { releaseNotesUrl: 'https://freepdf.ch/versionshinweise.html' },
});
