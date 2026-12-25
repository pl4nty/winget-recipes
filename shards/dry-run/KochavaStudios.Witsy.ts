export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kochava-Studios',
		repo: 'witsy',
	},
	urls: [
		'https://github.com/Kochava-Studios/witsy/releases/download/v{version}/Witsy-{version}-win32-x64.Setup.exe',
	],
});
