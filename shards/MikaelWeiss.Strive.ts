export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MikaelWeiss',
		repo: 'strive-cli',
	},
	urls: [
		'https://github.com/MikaelWeiss/strive-cli/releases/download/v{version}/strive_{version}_windows_arm64.zip',
		'https://github.com/MikaelWeiss/strive-cli/releases/download/v{version}/strive_{version}_windows_amd64.zip',
	],
});
