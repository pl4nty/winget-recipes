export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://siril.org/download/',
		regex:
			/https:\/\/free-astro\.org\/download\/siril-(?<version>\d+(?:\.\d+)+)-(?<toolchain>[a-z0-9]+)-setup\.exe/i,
	},
	urls: [
		{
			url: 'https://free-astro.org/download/siril-{version}-{captures.toolchain}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
