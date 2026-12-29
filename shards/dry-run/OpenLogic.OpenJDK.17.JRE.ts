export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.openlogic.com/openjdk-downloads?page=3',
		regex: /openlogic-openjdk-jre-(\d+(?:[._]\d+)+)\+9-windows-x64\.msi/i,
	},
	urls: [
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk-jre/{version}+9/openlogic-openjdk-jre-{version}+9-windows-x64.msi',
	],
});
