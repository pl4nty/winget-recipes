export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://symphony.com/support/downloads',
		regex: /SymphonyDesktopApplication-Win64-(\d+(?:[._]\d+)+)\.msixbundle/i,
	},
	urls: [
		'https://static.symphony.com/sda/windows/{version}/SymphonyDesktopApplication-Win64-{version}.msixbundle',
	],
});
