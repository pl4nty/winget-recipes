export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'xql',
	},
	urls: [
		'https://github.com/excelano/xql/releases/download/v{version}/xql_{version}_windows_amd64.zip',
	],
});
