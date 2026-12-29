export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.openlogic.com/openjdk-downloads?order=field_operating_system&sort=desc',
		regex: /openlogic-openjdk-jre-(\d+(?:[._]\d+)+)\+10-windows-x64\.msi/i,
	},
	urls: [
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk-jre/{version}+10/openlogic-openjdk-jre-{version}+10-windows-x64.msi',
	],
});
