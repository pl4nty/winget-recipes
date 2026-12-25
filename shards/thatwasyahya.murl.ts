export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thatwasyahya',
		repo: 'mURL',
	},
	urls: [
		{
			url: 'https://github.com/thatwasyahya/mURL/releases/download/v{version}/murl-v{version}-x86_64-pc-windows-msvc.zip',
			nestedInstallerMatches: ['murl.exe'],
		},
	],
});
