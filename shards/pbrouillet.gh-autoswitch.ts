export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pbrouillet',
		repo: 'gh-autoswitch',
	},
	urls: [
		'https://github.com/pbrouillet/gh-autoswitch/releases/download/v{version}/gh-autoswitch-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/pbrouillet/gh-autoswitch/releases/download/v{version}/gh-autoswitch-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
