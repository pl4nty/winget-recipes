export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sigoden',
		repo: 'dufs',
	},
	urls: [
		'https://github.com/sigoden/dufs/releases/download/v{version}/dufs-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/sigoden/dufs/releases/download/v{version}/dufs-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
