export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Alia5',
		repo: 'VIIPER',
	},
	urls: [
		'https://github.com/Alia5/VIIPER/releases/download/v{version}/viiper-windows-amd64.exe',
		'https://github.com/Alia5/VIIPER/releases/download/v{version}/viiper-windows-arm64.exe',
	],
});
