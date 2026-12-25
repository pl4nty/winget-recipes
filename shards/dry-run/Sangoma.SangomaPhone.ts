export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sangoma',
		repo: 'desktop-softphone',
	},
	urls: [
		'https://github.com/sangoma/desktop-softphone/releases/download/v{version}/Sangoma-Phone-{version}-win-x64.exe',
		'https://github.com/sangoma/desktop-softphone/releases/download/v{version}/Sangoma-Phone-{version}-win-x64.msi',
	],
});
