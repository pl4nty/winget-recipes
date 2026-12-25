export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://dragon-lang.org/downloads',
		regex: /\/Dragon_v(\d+(?:\.\d+)+)_Windows_x86_64\.zip/i,
	},
	urls: [
		{
			url: 'https://dragon-lang.org/Dragon_v{version}_Windows_x86_64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://dragon-lang.org/Dragon_v{version}_Windows_aarch64.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
