export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/projectlibre/rss?path=/ProjectLibre',
		regex: /ProjectLibre-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://sourceforge.net/projects/projectlibre/files/ProjectLibre/{version}/ProjectLibre-{version}.msi',
	],
});
