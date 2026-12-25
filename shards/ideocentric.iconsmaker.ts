export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ideocentric',
		repo: 'iconsmaker',
	},
	urls: [
		'https://github.com/ideocentric/iconsmaker/releases/download/{github.rawTag}/iconsmaker-{version}-arm64.msi',
		'https://github.com/ideocentric/iconsmaker/releases/download/{github.rawTag}/iconsmaker-{version}-x86_64.msi',
	],
});
