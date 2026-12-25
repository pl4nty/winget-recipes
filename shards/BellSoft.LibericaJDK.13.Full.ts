export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.bell-sw.com/v1/liberica/releases?version-feature=13&version-modifier=latest&os=windows&package-type=msi&bundle-type=jdk-full',
		path: '0.version',
	},
	urls: [
		{
			url: 'https://download.bell-sw.com/java/{version}/bellsoft-jdk{version}-windows-i586-full.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://download.bell-sw.com/java/{version}/bellsoft-jdk{version}-windows-amd64-full.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://bell-sw.com/pages/liberica-release-notes-{version|+|-}/',
	},
});
