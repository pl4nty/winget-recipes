export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.dola.com/service/settings/v3/?device_platform=web&brand=cici&aid=582465',
		path: 'data.settings.saman_update_address.version',
	},
	urls: [
		'https://www.dola.com/download-desktop/cdn_obj/cici_pc/{version}/Dola_installer_{version}.exe',
	],
});
