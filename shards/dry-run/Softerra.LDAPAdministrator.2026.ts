export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ldapadministrator.com/download.htm',
		regex: /ldapadmin-(\d+(?:\.\d+)+)-x86-eng\.msi/i,
	},
	urls: [
		'https://downloads.softerra.com/ldapadmin/ldapadmin-{version}-x86-eng.msi',
		'https://downloads.softerra.com/ldapadmin/ldapadmin-{version}-x64-eng.msi',
		'https://downloads.softerra.com/ldapadmin/ldapadmin-{version}-x86-deu.msi',
		'https://downloads.softerra.com/ldapadmin/ldapadmin-{version}-x64-deu.msi',
	],
});
