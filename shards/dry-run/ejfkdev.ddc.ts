export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ejfkdev',
		repo: 'ddc',
	},
	urls: [
		'https://github.com/ejfkdev/ddc/releases/download/v{version}/ddc-v{version}-x86_64-pc-windows-msvc.exe',
		'https://github.com/ejfkdev/ddc/releases/download/v{version}/ddc-v{version}-aarch64-pc-windows-msvc.exe',
	],
});
