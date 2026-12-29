export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://opensourcephysics.github.io/tracker-website/',
		regex: /Tracker-(\d+(?:\.\d+)+)-windows-x64-installer\.exe/i,
	},
	urls: ['https://physlets.org/tracker/installers/Tracker-{version}-windows-x64-installer.exe'],
});
