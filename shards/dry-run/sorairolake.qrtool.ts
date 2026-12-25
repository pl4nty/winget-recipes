export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sorairolake',
		repo: 'qrtool',
	},
	urls: [
		'https://github.com/sorairolake/qrtool/releases/download/v{version}/qrtool-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/sorairolake/qrtool/releases/download/v{version}/qrtool-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
