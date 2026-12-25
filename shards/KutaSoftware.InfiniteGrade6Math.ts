export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.kutasoftware.com/trial/ig6dl.html',
		regex: /\/trial\/win\/IG6-Trial-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://cdn.kutasoftware.com/trial/win/IG6-Trial-{version}-x64.msi',
		'https://cdn.kutasoftware.com/trial/win/IG6-Trial-{version}-ARM64.msi',
	],
});
