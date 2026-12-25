export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://resolume.com/download/',
		regex: /Resolume_Avenue_(?<version>\d+_\d+_\d+)_rev_(?<rev>\d+)_Installer\.dmg/i,
	},
	version: '{version|_|.}.{captures.rev}',
	urls: [
		'https://dd5sgwxv3xok.cloudfront.net/Resolume_Avenue_{version}_rev_{captures.rev}_Installer.exe',
	],
});
