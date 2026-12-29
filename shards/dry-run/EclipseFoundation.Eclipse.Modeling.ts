export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.eclipse.org/technology/epp/downloads/release/release.xml',
		regex: /<present>(\d+(?:-\d+)+)/i,
	},
	urls: [
		'https://www.eclipse.org/downloads/download.php?file=/technology/epp/downloads/release/{version}/R/eclipse-modeling-{version}-R-win32-x86_64.zip&r=1',
		'https://www.eclipse.org/downloads/download.php?file=/technology/epp/downloads/release/{version}/R/eclipse-modeling-{version}-R-win32-aarch64.zip&r=1',
	],
});
