export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Archeb',
		repo: 'opentrace',
	},
	urls: [
		'https://github.com/Archeb/opentrace/releases/download/v{version}/win-x64.zip',
		'https://github.com/Archeb/opentrace/releases/download/v{version}/win-arm64.zip',
	],
});
