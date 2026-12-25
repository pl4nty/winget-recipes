export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rnwood',
		repo: 'smtp4dev',
	},
	urls: [
		'https://github.com/rnwood/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev.Desktop-win-x64-{version}.zip',
	],
});
