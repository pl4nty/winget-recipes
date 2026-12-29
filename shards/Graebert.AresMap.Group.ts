function aresMap(page: string, year: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://help.graebert.com/en/articles/${page}`,
			regex: new RegExp(
				String.raw`files\.graebert\.com\/aresmap\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_Map_${year}_SP[\d.]+_[\d.]+_\d+)_x64\.exe`,
				'i',
			),
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		urls: ['https://files.graebert.com/aresmap/{captures.dir}/{captures.file}_x64.exe'],
	});
}

export default {
	'Graebert.AresMap.2022': aresMap('6441374-download-link-of-ares-map-2022-sp3-1', '2022'),
	'Graebert.AresMap.2023': aresMap('6441455-download-link-of-ares-map-2023-sp1', '2023'),
};
