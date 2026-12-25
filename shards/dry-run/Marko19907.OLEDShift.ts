export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Marko19907',
		repo: 'OLEDShift',
	},
	urls: [
		'https://github.com/Marko19907/OLEDShift/releases/download/v{version}/OLEDShift_{version}_x64.exe',
		'https://github.com/Marko19907/OLEDShift/releases/download/v{version}/OLEDShift_{version}_arm64.exe',
	],
});
