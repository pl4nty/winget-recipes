export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.singular.live/recast',
		regex: /SingularRecast-(\d+(?:\.\d+)+)-Installer\.exe/i,
	},
	urls: ['https://updatecdn.singular.live/recast/SingularRecast-{version}-Installer.exe'],
});
