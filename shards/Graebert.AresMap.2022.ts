export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://help.graebert.com/en/articles/6441374-download-link-of-ares-map-2022-sp3-1',
		regex:
			/files\.graebert\.com\/aresmap\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_Map_2022_SP[\d.]+_[\d.]+_\d+)_x64\.exe/i,
	},
	version: '{captures.y}.{captures.sp}.{captures.b}',
	urls: ['https://files.graebert.com/aresmap/{captures.dir}/{captures.file}_x64.exe'],
});
