export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'masonhuemmer',
		repo: 'm365',
	},
	urls: [
		'https://github.com/masonhuemmer/m365/releases/download/v{version}/m365_{version}_windows_amd64.zip',
		'https://github.com/masonhuemmer/m365/releases/download/v{version}/m365_{version}_windows_arm64.zip',
	],
});
