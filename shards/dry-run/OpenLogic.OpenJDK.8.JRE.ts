export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.openlogic.com/openjdk-downloads?page=2',
		regex: /openlogic-openjdk-jre-(8u\d+-b\d+)-windows-x64\.msi/i,
	},
	urls: [
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk-jre/{version}/openlogic-openjdk-jre-{version}-windows-x64.msi',
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk-jre/{version}/openlogic-openjdk-jre-{version}-windows-x32.msi',
	],
});
