export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sharkdp',
		repo: 'vivid',
	},
	urls: [
		'https://github.com/sharkdp/vivid/releases/download/v{version}/vivid-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/sharkdp/vivid/releases/download/v{version}/vivid-v{version}-i686-pc-windows-msvc.zip',
	],
});
