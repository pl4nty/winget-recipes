export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://curl.se/windows/',
		regex:
			/dl-(?<curl>[\d.]+_\d+)\/curl-[\d.]+_\d+-win64-mingw\.zip[\s\S]*?trurl-(?<version>\d+(?:\.\d+)+)\.tar\.gz/i,
	},
	urls: [
		{
			url: 'https://curl.se/windows/dl-{captures.curl}/curl-{captures.curl}-win64-mingw.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://curl.se/windows/dl-{captures.curl}/curl-{captures.curl}-win64a-mingw.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/curl/trurl/releases/tag/trurl-{version}',
	},
});
