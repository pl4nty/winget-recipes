export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://imsreleases.blob.core.windows.net/universal/production/v4-version.txt',
		regex: /^\W*(?<version>\d+\.\d+\.\d+)\s*$/i,
	},
	urls: [
		'https://imsreleases.blob.core.windows.net/universal/production/{version}/PowerShellUniversal.Desktop.{version}.exe',
	],
});
