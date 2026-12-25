export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://resolume.com/download/',
		regex: /Resolume_Arena_(?<version>\d+_\d+_\d+)_rev_(?<rev>\d+)_Installer\.dmg/i,
	},
	version: '{version|_|.}.{captures.rev}',
	urls: [
		'https://dd5sgwxv3xok.cloudfront.net/Resolume_Arena_{version}_rev_{captures.rev}_Installer.exe',
	],
});
