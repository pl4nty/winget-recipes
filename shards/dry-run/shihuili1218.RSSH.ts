export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rssh-org',
		repo: 'rssh',
	},
	urls: [
		'https://github.com/rssh-org/rssh/releases/download/v{version}/rssh-{version}-windows-x86_64-setup.exe',
		'https://github.com/rssh-org/rssh/releases/download/v{version}/rssh-{version}-windows-x86_64.msi',
	],
});
