export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SunshineStream',
		repo: 'Sunshine',
	},
	urls: [
		'https://github.com/SunshineStream/Sunshine/releases/download/v{version}/Sunshine-Windows-AMD64-installer.msi',
		'https://github.com/SunshineStream/Sunshine/releases/download/v{version}/Sunshine-Windows-ARM64-installer.msi',
	],
});
