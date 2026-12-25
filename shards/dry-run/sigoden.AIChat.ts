export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sigoden',
		repo: 'aichat',
	},
	urls: [
		'https://github.com/sigoden/aichat/releases/download/v{version}/aichat-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/sigoden/aichat/releases/download/v{version}/aichat-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/sigoden/aichat/releases/download/v{version}/aichat-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
