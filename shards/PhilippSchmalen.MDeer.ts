export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'philippschmalen',
		repo: 'mdeer',
	},
	urls: [
		'https://github.com/philippschmalen/mdeer/releases/download/v{version}/mdeer-x86_64-windows.exe',
	],
});
