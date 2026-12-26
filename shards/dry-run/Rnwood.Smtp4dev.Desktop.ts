export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smtp4dev',
		repo: 'smtp4dev',
	},
	urls: [
		'https://github.com/smtp4dev/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev.Desktop-win-x64-{version}.zip',
	],
});
