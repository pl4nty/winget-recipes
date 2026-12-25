export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://help.graebert.com/en/articles/7949329-download-links-of-ares-mechanical-2022',
		regex:
			/files\.graebert\.com\/aresmechanical\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_M_2022_SP[\d.]+_[\d.]+_\d+)_x64\.exe/i,
	},
	version: '{captures.y}.{captures.sp}.{captures.b}',
	urls: ['https://files.graebert.com/aresmechanical/{captures.dir}/{captures.file}_x64.exe'],
});
