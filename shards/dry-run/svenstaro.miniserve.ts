export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'svenstaro',
		repo: 'miniserve',
	},
	urls: [
		'https://github.com/svenstaro/miniserve/releases/download/v{version}/miniserve-{version}-i686-pc-windows-msvc.exe',
		'https://github.com/svenstaro/miniserve/releases/download/v{version}/miniserve-{version}-x86_64-pc-windows-msvc.exe',
	],
});
