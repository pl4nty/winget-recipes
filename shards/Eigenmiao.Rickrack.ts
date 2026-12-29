export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eigenmiao',
		repo: 'Rickrack',
	},
	urls: [
		'https://github.com/eigenmiao/Rickrack/releases/download/{github.rawTag}/Rickrack_v{version}_en_windows_AMD64.exe',
	],
});
