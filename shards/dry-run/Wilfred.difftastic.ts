export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Wilfred',
		repo: 'difftastic',
	},
	urls: [
		'https://github.com/Wilfred/difftastic/releases/download/{version}/difft-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/Wilfred/difftastic/releases/download/{version}/difft-{version}-aarch64-pc-windows-msvc.zip',
	],
});
