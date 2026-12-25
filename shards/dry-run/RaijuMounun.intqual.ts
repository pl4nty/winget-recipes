export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RaijuMounun',
		repo: 'intqual',
	},
	urls: [
		'https://github.com/RaijuMounun/intqual/releases/download/v{version}/intqual-windows-amd64.exe',
	],
});
