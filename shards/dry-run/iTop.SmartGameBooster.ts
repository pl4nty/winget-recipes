export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.itopupdate.com/dl/smartgb/smart_game_booster_setup.exe'],
	replace: true,
});
