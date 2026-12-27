export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'denoland',
		repo: 'deno',
	},
	urls: [
		'https://github.com/denoland/deno/releases/download/v{version}/deno-x86_64-pc-windows-msvc.zip',
		'https://github.com/denoland/deno/releases/download/v{version}/deno-aarch64-pc-windows-msvc.zip',
	],
});
