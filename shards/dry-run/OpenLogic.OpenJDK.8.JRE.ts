export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.openlogic.com/openjdk-downloads?order=field_operating_system&sort=desc',
		regex: /openlogic-openjdk-jre-8u(\d+)-b09-windows-x64\.msi/i,
	},
	urls: [
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk-jre/8u{version}-b09/openlogic-openjdk-jre-8u{version}-b09-windows-x64.msi',
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk-jre/8u{version}-b09/openlogic-openjdk-jre-8u{version}-b09-windows-x32.msi',
	],
});
