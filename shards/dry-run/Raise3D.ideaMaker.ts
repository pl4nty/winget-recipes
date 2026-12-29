export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.raise3d.com/download',
		regex: /(?<build>[\d._]+)\/install_ideaMaker_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://downcdn.raise3d.com/ideamaker/release/{captures.build}/install_ideaMaker_{version}.exe',
	],
});
