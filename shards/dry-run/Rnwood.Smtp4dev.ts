export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smtp4dev',
		repo: 'smtp4dev',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^(?=\d+(?:\.\d+)+$)/,
	},
	urls: [
		'https://github.com/smtp4dev/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev-win-x64-{version}.zip',
		'https://github.com/smtp4dev/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev-win-arm64-{version}.zip',
	],
});
