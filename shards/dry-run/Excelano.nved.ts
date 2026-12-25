export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'nved',
	},
	urls: [
		'https://github.com/excelano/nved/releases/download/v{version}/nved_{version}_windows_amd64.zip',
		'https://github.com/excelano/nved/releases/download/v{version}/nved_{version}_windows_arm64.zip',
	],
});
