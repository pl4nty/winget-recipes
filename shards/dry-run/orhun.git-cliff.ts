export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'orhun',
		repo: 'git-cliff',
	},
	urls: [
		'https://github.com/orhun/git-cliff/releases/download/v{version}/git-cliff-{version}-i686-pc-windows-msvc.zip',
		'https://github.com/orhun/git-cliff/releases/download/v{version}/git-cliff-{version}-x86_64-pc-windows-gnu.zip',
		'https://github.com/orhun/git-cliff/releases/download/v{version}/git-cliff-{version}-aarch64-pc-windows-msvc.zip',
	],
});
