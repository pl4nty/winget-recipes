export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://mementodatabase.com/download/',
		regex: /mementodb-(\d+(?:\.\d+)+)-win64\.exe/i,
	},
	urls: [
		'https://mementodatabase.com/download/mementodb-{version}-win64.exe',
		'https://mementodatabase.com/download/mementodb-{version}-win.exe',
	],
});
