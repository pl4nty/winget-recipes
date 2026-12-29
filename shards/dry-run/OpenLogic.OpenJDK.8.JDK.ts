export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.openlogic.com/openjdk-downloads?page=2',
		regex: /openlogic-openjdk-8u(\d+)-b09-windows-x32\.msi/i,
	},
	urls: [
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk/8u{version}-b09/openlogic-openjdk-8u{version}-b09-windows-x32.msi',
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk/8u{version}-b09/openlogic-openjdk-8u{version}-b09-windows-x64.msi',
	],
});
