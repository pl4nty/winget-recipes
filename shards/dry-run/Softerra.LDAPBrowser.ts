export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ldapadministrator.com/download.htm',
		regex: /ldapadmin\/ldapbrowser-(\d+(?:\.\d+)+)-x86-eng\.msi/i,
	},
	urls: [
		'https://downloads.softerra.com/ldapadmin/ldapbrowser-{version}-x86-eng.msi',
		'https://downloads.softerra.com/ldapadmin/ldapbrowser-{version}-x64-eng.msi',
		'https://downloads.softerra.com/ldapadmin/ldapbrowser-{version}-x86-deu.msi',
		'https://downloads.softerra.com/ldapadmin/ldapbrowser-{version}-x64-deu.msi',
	],
});
