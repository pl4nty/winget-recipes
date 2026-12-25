export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vouch-sh',
		repo: 'vouch',
	},
	urls: [
		'https://github.com/vouch-sh/vouch/releases/download/v{version}/vouch-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/vouch-sh/vouch/releases/download/v{version}/vouch-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
