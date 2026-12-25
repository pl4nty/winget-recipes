export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZeroMarker',
		repo: 'Diff',
	},
	urls: [
		'https://github.com/ZeroMarker/Diff/releases/download/{github.rawTag}/Diff.Viewer_{version}_x64-setup.exe',
		'https://github.com/ZeroMarker/Diff/releases/download/{github.rawTag}/Diff.Viewer_{version}_x64_en-US.msi',
	],
});
