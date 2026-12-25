export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tatsh',
		repo: 'winpbcopy',
	},
	urls: [
		{
			url: 'https://github.com/Tatsh/winpbcopy/releases/download/v{version}/winpbcopy-{version}-ucrt64-Release.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/Tatsh/winpbcopy/releases/download/v{version}/winpbcopy-{version}-clangarm64-Release.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://github.com/Tatsh/winpbcopy/releases/download/v{version}/winpbcopy-{version}-ucrt64-Release.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/Tatsh/winpbcopy/releases/download/v{version}/winpbcopy-{version}-clangarm64-Release.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
