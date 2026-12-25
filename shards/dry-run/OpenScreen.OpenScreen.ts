export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getopenscreen',
		repo: 'openscreen',
	},
	urls: [
		'https://github.com/getopenscreen/openscreen/releases/download/v{version}/Openscreen.Setup.{version}-x64.exe',
		'https://github.com/getopenscreen/openscreen/releases/download/v{version}/Openscreen.Setup.{version}-arm64.exe',
	],
});
