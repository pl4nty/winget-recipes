export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KiCad',
		repo: 'kicad-source-mirror',
	},
	urls: [
		'https://github.com/KiCad/kicad-source-mirror/releases/download/{version}/kicad-{version}-x86_64.exe',
		'https://github.com/KiCad/kicad-source-mirror/releases/download/{version}/kicad-{version}-arm64.exe',
	],
});
