export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.fournova.com/tower3-win/stable/releases/latest.json',
		regex: /(?<build>\d+)-(?<part2>[0-9a-f]+)\/Tower-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.git-tower.com/apps/tower3-win/{captures.build}-{captures.part2}/Tower-{version}.exe',
		'https://www.git-tower.com/apps/tower3-win/{captures.build}-{captures.part2}/Tower-{version}.msi',
	],
});
