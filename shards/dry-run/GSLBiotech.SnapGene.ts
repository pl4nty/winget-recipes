export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.snapgene.com/latestRelease.php?appName=SnapGene&os=windows&architecture=x86_64',
		regex: /(?<build>[\d._]+)\/(?<version>\d+(?:\.\d+)+)\/snapgene_\k<version>_win\.exe/i,
	},
	urls: [
		'https://cdn.snapgene.com/downloads/SnapGene/9.x/{captures.build}/{version}/snapgene_{version}_win.exe',
	],
});
