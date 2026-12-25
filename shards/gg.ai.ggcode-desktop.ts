export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'topcheer',
		repo: 'ggcode',
	},
	urls: [
		'https://github.com/topcheer/ggcode/releases/download/{github.rawTag}/ggcode-desktop_{version}_windows_arm64.msi',
		'https://github.com/topcheer/ggcode/releases/download/{github.rawTag}/ggcode-desktop_{version}_windows_x64.msi',
	],
});
