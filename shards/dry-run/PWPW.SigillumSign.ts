export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sigillum.pl/pliki',
		regex: /Sigillum_sign_od_(?<build>\d+)\/Sigillum_(?<version>\d+(?:\.\d+)+)_x64\.msi/i,
	},
	urls: [
		'https://sigillum.pl/binaries/content/assets/Pliki/Sigillum_sign_od_{captures.build}/Sigillum_{version}_x64.msi',
		'https://sigillum.pl/binaries/content/assets/Pliki/Sigillum_sign_od_{captures.build}/Sigillum_{version}_x86.msi',
	],
});
