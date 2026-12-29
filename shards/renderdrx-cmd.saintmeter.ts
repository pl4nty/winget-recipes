export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'renderdrx-cmd',
		repo: 'saintmeter-native',
	},
	urls: [
		'https://github.com/renderdrx-cmd/saintmeter-native/releases/download/v{version}/saintmeter-{version}-windows-x64-setup.exe',
	],
});
