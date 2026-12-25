export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'viarotel-org',
		repo: 'escrcpy',
	},
	urls: [
		'https://github.com/viarotel-org/escrcpy/releases/download/v{version}/Escrcpy-{version}-win-setup-x64.exe',
		'https://github.com/viarotel-org/escrcpy/releases/download/v{version}/Escrcpy-{version}-win-setup-arm64.exe',
	],
});
