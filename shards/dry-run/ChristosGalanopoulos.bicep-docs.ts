export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'christosgalano',
		repo: 'bicep-docs',
	},
	urls: [
		'https://github.com/christosgalano/bicep-docs/releases/download/v{version}/bicep-docs_windows_amd64.zip',
		'https://github.com/christosgalano/bicep-docs/releases/download/v{version}/bicep-docs_windows_arm64.zip',
	],
});
