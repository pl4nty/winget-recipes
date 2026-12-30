export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SecurityRonin',
		repo: 'timeglyph',
	},
	urls: [
		'https://github.com/SecurityRonin/timeglyph/releases/download/v{version}/timeglyph-{version}-x86_64-pc-windows-msvc.msi',
	],
});
