export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ShouChenICU',
		repo: 'FastSync',
	},
	urls: [
		'https://github.com/ShouChenICU/FastSync/releases/download/v{version}/fastsync-v{version}-x86_64-pc-windows-msvc.exe',
		'https://github.com/ShouChenICU/FastSync/releases/download/v{version}/fastsync-v{version}-aarch64-pc-windows-msvc.exe',
	],
});
