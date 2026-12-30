export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.hms-networks.com/support/general-downloads',
		regex: /ebuddy-(?<slug>\d+(?:-\d+)+)\.msi/,
	},
	version: { source: 'display' },
	urls: [
		'https://hmsnetworks.blob.core.windows.net/nlw/docs/default-source/products/ewon/monitored/software/ebuddy-{captures.slug}.msi',
	],
});
