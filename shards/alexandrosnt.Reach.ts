export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alexandrosnt',
		repo: 'Reach',
	},
	urls: [
		'https://github.com/alexandrosnt/Reach/releases/download/{github.rawTag}/Reach_{version}_x64-setup.exe',
		'https://github.com/alexandrosnt/Reach/releases/download/{github.rawTag}/Reach_{version}_x64_en-US.msi',
	],
});
