export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.cherry.de/en-us/products/software-services/cherry-keys',
		regex: /CherryKeys_x86_(\d+(?:_\d+)+)\.msi/i,
	},
	urls: [
		'https://www.cherry.de/fileadmin/media/Corporate/Software/CherryKeys_x86_{version}.msi',
		'https://www.cherry.de/fileadmin/media/Corporate/Software/CherryKeys_x64_{version}__1_.msi',
	],
});
