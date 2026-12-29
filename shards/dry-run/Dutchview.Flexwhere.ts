export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://flexwhere.co.uk/support/info/where-do-i-download-the-latest-version-of-flexwhere-for-desktop/',
		regex: /releases\.flexwhere\.net\/Flexwhere\+for\+Desktop\+(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://s3.eu-central-1.amazonaws.com/releases.flexwhere.net/Flexwhere+for+Desktop+{version}.msi',
	],
});
