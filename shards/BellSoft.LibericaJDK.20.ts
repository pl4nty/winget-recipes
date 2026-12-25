export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.bell-sw.com/v1/liberica/releases?version-feature=20&version-modifier=latest&os=windows&package-type=msi&bundle-type=jdk',
		path: '0.version',
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://download.bell-sw.com/java/{version}/bellsoft-jdk{version}-windows-amd64.msi',
		'https://download.bell-sw.com/java/{version}/bellsoft-jdk{version}-windows-i586.msi',
		'https://download.bell-sw.com/java/{version}/bellsoft-jdk{version}-windows-aarch64.msi',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://docs.bell-sw.com/liberica-jdk/{data.0.version|+|b}/general/release-notes/',
	},
});
