export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sharkdp',
		repo: 'pastel',
	},
	urls: [
		'https://github.com/sharkdp/pastel/releases/download/v{version}/pastel-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/sharkdp/pastel/releases/download/v{version}/pastel-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
