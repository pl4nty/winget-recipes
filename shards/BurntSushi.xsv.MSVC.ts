export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BurntSushi',
		repo: 'xsv',
	},
	urls: [
		'https://github.com/BurntSushi/xsv/releases/download/{github.rawTag}/xsv-{version}-i686-pc-windows-msvc.zip',
		'https://github.com/BurntSushi/xsv/releases/download/{github.rawTag}/xsv-{version}-x86_64-pc-windows-msvc.zip',
	],
});
