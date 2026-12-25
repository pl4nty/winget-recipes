export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bootandy',
		repo: 'dust',
	},
	urls: [
		'https://github.com/bootandy/dust/releases/download/v{version}/dust-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/bootandy/dust/releases/download/v{version}/dust-v{version}-x86_64-pc-windows-gnu.zip',
		'https://github.com/bootandy/dust/releases/download/v{version}/dust-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
