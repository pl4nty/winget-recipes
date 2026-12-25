export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'xray',
	},
	urls: [
		'https://github.com/excelano/xray/releases/download/v{version}/x-ray-x86_64-pc-windows-msvc.zip',
	],
});
