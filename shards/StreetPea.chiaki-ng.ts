export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chiaki-ng',
		repo: 'chiaki-ng',
	},
	urls: [
		'https://github.com/chiaki-ng/chiaki-ng/releases/download/{github.rawTag}/chiaki-ng-win_x64-MSYS2-installer.exe',
		'https://github.com/chiaki-ng/chiaki-ng/releases/download/{github.rawTag}/chiaki-ng-win_arm64-MSYS2-installer.exe',
	],
});
