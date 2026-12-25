export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'altfins-com',
		repo: 'altfins-cli',
	},
	urls: [
		'https://github.com/altfins-com/altfins-cli/releases/download/v{version}/af_{version}_windows_arm64.zip',
		'https://github.com/altfins-com/altfins-cli/releases/download/v{version}/af_{version}_windows_amd64.zip',
	],
});
