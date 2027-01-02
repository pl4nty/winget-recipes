export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://us.ipevo.com/pages/annotator-download',
		regex: /Version: (\d+(?:\.\d+)+)<br>/i,
	},
	urls: [
		'https://ipevo0.sharepoint.com/:u:/s/For/EXJ3E3hQqWRMsYMiMWpCbPABQ6uOxLJVWT_h3KUxgv8H0w?e=Xgkw4d&download=1',
	],
});
