export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kimwalisch',
		repo: 'primecount-winget',
	},
	urls: [
		'https://github.com/kimwalisch/primecount-winget/releases/download/v{version}/Primecount-{version}-win-x64.exe',
		'https://github.com/kimwalisch/primecount-winget/releases/download/v{version}/Primecount-{version}-win-arm64.exe',
	],
});
