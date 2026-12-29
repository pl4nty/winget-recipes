export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kohii',
		repo: 'smoothcsv3',
	},
	urls: [
		'https://github.com/kohii/smoothcsv3/releases/download/v{version}/SmoothCSV_{version}_x64_en-US.msi',
		'https://github.com/kohii/smoothcsv3/releases/download/v{version}/SmoothCSV_{version}_arm64_en-US.msi',
	],
});
