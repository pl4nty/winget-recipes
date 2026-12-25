export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EpicMorg',
		repo: 'enodia',
		tagRegex: /(?:\+|%2B)\d+$/,
	},
	urls: [
		'https://github.com/EpicMorg/enodia/releases/download/{github.rawTag}/enodia_windows_386.zip',
		'https://github.com/EpicMorg/enodia/releases/download/{github.rawTag}/enodia_windows_amd64.zip',
		'https://github.com/EpicMorg/enodia/releases/download/{github.rawTag}/enodia_windows_arm64.zip',
	],
});
