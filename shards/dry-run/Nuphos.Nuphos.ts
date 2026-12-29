export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://nuphos-releases.s3.amazonaws.com/desktop/latest.yml',
	},
	urls: [
		'https://nuphos-releases.s3.amazonaws.com/desktop/Nuphos-{version}-x64.exe',
		'https://nuphos-releases.s3.amazonaws.com/desktop/Nuphos-{version}-arm64.exe',
	],
});
