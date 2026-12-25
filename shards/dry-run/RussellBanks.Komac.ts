export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'russellbanks',
		repo: 'Komac',
	},
	urls: [
		'https://github.com/russellbanks/Komac/releases/download/v{version}/komac-setup-{version}-x86_64-pc-windows-msvc.exe',
		'https://github.com/russellbanks/Komac/releases/download/v{version}/komac-setup-{version}-aarch64-pc-windows-msvc.exe',
	],
});
