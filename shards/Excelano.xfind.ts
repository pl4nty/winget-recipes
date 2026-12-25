export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'xfiles',
	},
	urls: [
		'https://github.com/excelano/xfiles/releases/download/{github.rawTag}/xfind_{version}_windows_amd64.zip',
	],
});
