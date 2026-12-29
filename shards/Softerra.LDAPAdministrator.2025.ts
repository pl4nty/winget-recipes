export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ldapadministrator.com/resources/english/2025/releasenotes.html',
		regex: /\s*Version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.softerra.com/ldapadmin/ldapadmin-{version}-x86-eng.msi',
		'https://downloads.softerra.com/ldapadmin/ldapadmin-{version}-x64-eng.msi',
		'https://downloads.softerra.com/ldapadmin/ldapadmin-{version}-x86-deu.msi',
		'https://downloads.softerra.com/ldapadmin/ldapadmin-{version}-x64-deu.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ldapadministrator.com/resources/english/2025/releasenotes.html',
	},
});
