export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.uziregister.nl/uzi-pas/activeer-en-installeer-uw-uzi-pas/overzicht-safesign-software',
		regex:
			/href="https:\/\/static\.uziregister\.nl\/safesign-ic-minidriver-win-(?<version>\d+(?:\.\d+)+)-(?<suffix>aet\.\d+)\.zip"/i,
	},
	urls: [
		'https://static.uziregister.nl/safesign-ic-minidriver-win-{version}-{captures.suffix}.zip',
	],
});
