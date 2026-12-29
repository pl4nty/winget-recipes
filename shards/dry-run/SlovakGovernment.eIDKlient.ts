export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://eidas.minv.sk/download/files/windows/x64/eID_klient_release_notes.txt',
		regex: /,\s*verzia\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://eidas.minv.sk/downloadservice/eidklient/windows/eID_klient.msi',
		'https://eidas.minv.sk/download/files/windows/x64/eID_klient.msi',
	],
});
