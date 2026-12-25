export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'blick-cli',
	},
	urls: [
		'https://github.com/excelano/blick-cli/releases/download/{github.rawTag}/blick_{version}_windows_amd64.zip',
	],
});
