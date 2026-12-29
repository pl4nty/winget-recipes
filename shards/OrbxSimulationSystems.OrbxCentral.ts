export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://orbxdirect.com/central',
		regex:
			/href="https:\/\/cdn\.orbxdirect\.com\/software\/central\/(?<version>\d+(?:\.\d+)+)-(?<hash>[0-9a-f]+)\/orbx-central-\d+(?:\.\d+)+\.exe"/i,
	},
	urls: [
		{
			url: 'https://cdn.orbxdirect.com/software/central/{version}-{captures.hash}/orbx-central-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
