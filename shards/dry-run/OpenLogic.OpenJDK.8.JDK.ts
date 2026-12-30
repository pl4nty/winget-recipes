export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.openlogic.com/openjdk-downloads?page=2',
		regex: /openlogic-openjdk-8u(?<version>\d+)-(?<build>b\d+)-windows-x32\.msi/i,
	},
	urls: [
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk/8u{version}-{captures.build}/openlogic-openjdk-8u{version}-{captures.build}-windows-x32.msi',
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk/8u{version}-{captures.build}/openlogic-openjdk-8u{version}-{captures.build}-windows-x64.msi',
	],
});
