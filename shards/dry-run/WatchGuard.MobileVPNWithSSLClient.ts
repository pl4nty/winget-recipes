export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://software.watchguard.com/SoftwareDownloads?current=true&familyId=a2RVr000000bJA9MAM',
		regex: /(?<version>\d+(?:_\d+)+)\/(?<build>[0-9a-f]+)\/WG-MVPN-SSL_\k<version>\.exe/i,
	},
	urls: [
		'https://cdn.watchguard.com/SoftwareCenter/Files/MUVPN_SSL/{version}/{captures.build}/WG-MVPN-SSL_{version}.exe',
	],
});
