export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Adembc',
		repo: 'lazyssh',
	},
	urls: [
		'https://github.com/Adembc/lazyssh/releases/download/{github.rawTag}/lazyssh_Windows_x86_64.zip',
		'https://github.com/Adembc/lazyssh/releases/download/{github.rawTag}/lazyssh_Windows_i386.zip',
		'https://github.com/Adembc/lazyssh/releases/download/{github.rawTag}/lazyssh_Windows_arm64.zip',
		{
			url: 'https://github.com/Adembc/lazyssh/releases/download/{github.rawTag}/lazyssh_Windows_armv6.zip',
			overrides: {
				Architecture: 'arm',
			},
		},
	],
});
