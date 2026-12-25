export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0PandaDEV',
		repo: 'Qopy',
	},
	urls: [
		'https://github.com/0PandaDEV/Qopy/releases/download/{github.rawTag}/Qopy-{version}_x64.msi',
		'https://github.com/0PandaDEV/Qopy/releases/download/{github.rawTag}/Qopy-{version}_arm64.msi',
	],
});
