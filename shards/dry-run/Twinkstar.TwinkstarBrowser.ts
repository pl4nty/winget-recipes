export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bbs.twinkstar.com/forum.php?mod=viewthread&tid=4227',
		regex: /Twinkstar_v(\d+(?:\.\d+)+)_Release\.exe/i,
	},
	urls: ['https://d1.twinkstar.com/win/Twinkstar_v{version}_Release.exe'],
});
