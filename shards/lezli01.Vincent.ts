export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lezli01',
		repo: 'vincent',
	},
	urls: [
		'https://github.com/lezli01/vincent/releases/download/v{version}/vincent_{version}_windows_arm64.zip',
		'https://github.com/lezli01/vincent/releases/download/v{version}/vincent_{version}_windows_amd64.zip',
	],
});
