export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zellij-org',
		repo: 'zellij',
	},
	urls: [
		'https://github.com/zellij-org/zellij/releases/download/v{version}/zellij-x86_64-pc-windows-msvc-installer.msi',
	],
});
