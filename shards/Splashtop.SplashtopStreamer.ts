export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://my.splashtop.com/srs/win'],
		regex: /\/Splashtop_Streamer_Win_INSTALLER_v(\d+(?:\.\d+)+)\.exe$/i,
	},
});
