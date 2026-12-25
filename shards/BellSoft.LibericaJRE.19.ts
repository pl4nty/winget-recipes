export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.bell-sw.com/v1/liberica/releases?version-feature=19&version-modifier=latest&os=windows&package-type=msi&bundle-type=jre',
		path: '0.version',
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://download.bell-sw.com/java/{version}/bellsoft-jre{version}-windows-i586.msi',
		'https://download.bell-sw.com/java/{version}/bellsoft-jre{version}-windows-amd64.msi',
		'https://download.bell-sw.com/java/{version}/bellsoft-jre{version}-windows-aarch64.msi',
	],
});
