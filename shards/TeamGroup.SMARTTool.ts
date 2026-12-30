export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://support.teamgroupinc.com/en/support/act.php?act=1&index_id=35'],
});
