export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Orange-OpenSource',
		repo: 'hurl',
	},
	urls: [
		'https://github.com/Orange-OpenSource/hurl/releases/download/{github.rawTag}/hurl-{version}-x86_64-pc-windows-msvc-installer.exe',
	],
});
