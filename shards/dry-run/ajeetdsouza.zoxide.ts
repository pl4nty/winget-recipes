export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ajeetdsouza',
		repo: 'zoxide',
	},
	urls: [
		'https://github.com/ajeetdsouza/zoxide/releases/download/v{version}/zoxide-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/ajeetdsouza/zoxide/releases/download/v{version}/zoxide-{version}-aarch64-pc-windows-msvc.zip',
	],
});
