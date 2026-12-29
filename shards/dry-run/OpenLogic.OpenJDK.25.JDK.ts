export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.openlogic.com/openjdk-downloads?page=2',
		regex: /openlogic-openjdk-(\d+(?:[._]\d+)+)\+8-windows-x64\.msi/i,
	},
	urls: [
		'https://builds.openlogic.com/downloadJDK/openlogic-openjdk/{version}+8/openlogic-openjdk-{version}+8-windows-x64.msi',
	],
});
