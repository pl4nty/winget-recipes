export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'code2rich',
		repo: 'rigdepot',
	},
	urls: [
		'https://github.com/code2rich/rigdepot/releases/download/v{version}/rgd_{version}_windows_amd64.zip',
		'https://github.com/code2rich/rigdepot/releases/download/v{version}/rgd_{version}_windows_arm64.zip',
	],
});
