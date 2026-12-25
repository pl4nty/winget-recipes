export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kimwalisch',
		repo: 'primesieve-winget',
	},
	urls: [
		'https://github.com/kimwalisch/primesieve-winget/releases/download/v{version}/Primesieve-{version}-win-x64.exe',
		'https://github.com/kimwalisch/primesieve-winget/releases/download/v{version}/Primesieve-{version}-win-arm64.exe',
	],
});
