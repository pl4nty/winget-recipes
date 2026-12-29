export default defineShard({
	strategy: 'json',
	version: ({ version }) => version.replace(/^V/, ''),
	json: {
		url: 'https://upgrade.zenithspace.net/upgrade_server/v2/check_upgrade?app_id=APP_ZSPACE_DESKTOP_WIN&app_version=V0.0.0&plat=app&skip_app_sync_upgrade=1',
		path: 'data.app_version',
	},
	urls: ['data.download_url'],
});
