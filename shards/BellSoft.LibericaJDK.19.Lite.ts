export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.bell-sw.com/v1/liberica/releases?version-feature=19&version-modifier=latest&os=windows&package-type=msi&bundle-type=jdk-lite',
		path: '0.version',
	},
	urls: [
		'https://download.bell-sw.com/java/{version}/bellsoft-jdk{version}-windows-i586-lite.msi',
		'https://download.bell-sw.com/java/{version}/bellsoft-jdk{version}-windows-amd64-lite.msi',
		'https://download.bell-sw.com/java/{version}/bellsoft-jdk{version}-windows-aarch64-lite.msi',
	],
});
