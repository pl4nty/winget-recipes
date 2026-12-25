export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rnwood',
		repo: 'smtp4dev',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/rnwood/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev-win-x64-{version}.zip',
		'https://github.com/rnwood/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev-win-arm64-{version}.zip',
	],
});
