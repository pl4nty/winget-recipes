export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JKamsker',
		repo: 'ztnet-cli',
	},
	urls: [
		'https://github.com/JKamsker/ztnet-cli/releases/download/{github.rawTag}/ztnet-{version}-x86_64-pc-windows-msvc.zip',
	],
});
