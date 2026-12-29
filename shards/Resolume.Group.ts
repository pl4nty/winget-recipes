function resolume(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://resolume.com/download/',
			regex: new RegExp(
				String.raw`Resolume_${name}_(?<version>\d+_\d+_\d+)_rev_(?<rev>\d+)_Installer\.dmg`,
				'i',
			),
		},
		version: '{version|_|.}.{captures.rev}',
		urls: [
			`https://dd5sgwxv3xok.cloudfront.net/Resolume_${name}_{version}_rev_{captures.rev}_Installer.exe`,
		],
	});
}

export default {
	'Resolume.Arena': resolume('Arena'),
	'Resolume.Avenue': resolume('Avenue'),
};
