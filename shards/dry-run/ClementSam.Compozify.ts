export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'profclems',
		repo: 'compozify',
	},
	urls: [
		'https://github.com/profclems/compozify/releases/download/v{version}/compozify_{version}_windows_386.zip',
		'https://github.com/profclems/compozify/releases/download/v{version}/compozify_{version}_windows_amd64.zip',
		'https://github.com/profclems/compozify/releases/download/v{version}/compozify_{version}_windows_arm64.zip',
	],
});
