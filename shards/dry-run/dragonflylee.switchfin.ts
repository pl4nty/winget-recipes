export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dragonflylee',
		repo: 'switchfin',
	},
	urls: [
		'https://github.com/dragonflylee/switchfin/releases/download/{version}/Switchfin-windows-x86.zip',
		'https://github.com/dragonflylee/switchfin/releases/download/{version}/Switchfin-windows-x64.zip',
		'https://github.com/dragonflylee/switchfin/releases/download/{version}/Switchfin-windows-arm64.zip',
	],
});
