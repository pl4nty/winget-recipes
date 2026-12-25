export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.boss.info/global/support/by_product/gt-1/updates_drivers/',
		regex: /BOSS TONE STUDIO for GT-1 Ver\.(\d+(?:\.\d+)+) for Windows/i,
	},
	urls: ['https://static.roland.com/assets/media/zip/bts_gt1_w{version|.|}.zip'],
});
