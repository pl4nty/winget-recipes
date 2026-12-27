export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZSeven-W',
		repo: 'op-studio',
	},
	urls: [
		'https://github.com/ZSeven-W/op-studio/releases/download/{github.rawTag}/OpenPencil-{version}-x64-win-setup.exe',
		'https://github.com/ZSeven-W/op-studio/releases/download/{github.rawTag}/OpenPencil-{version}-arm64-win-setup.exe',
	],
});
