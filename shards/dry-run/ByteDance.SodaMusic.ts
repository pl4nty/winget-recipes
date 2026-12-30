export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://is.snssdk.com/service/settings/v3/?caller_name=luna_home_page&device_id=085023802902',
		path: 'data.settings.pc_download.version',
	},
	urls: ['data.settings.pc_download.win32.ia32.url', 'data.settings.pc_download.win32.x64.url'],
});
