export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'violet2code',
		repo: 'magnify-snap',
	},
	urls: [
		'https://github.com/violet2code/magnify-snap/releases/download/{github.rawTag}/MagnifySnap-{version}-windows-x64-setup.exe',
	],
});
