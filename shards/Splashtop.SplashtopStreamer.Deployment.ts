export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://my.splashtop.com/csrs/win'],
		regex: /\/Splashtop_Streamer_Win_DEPLOY_INSTALLER_v(\d+(?:\.\d+)+)\.exe$/i,
	},
});
