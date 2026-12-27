export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.aliyundrive.com/desktop/version/update.json',
		regex:
			/"url"\s*:\s*"https:\/\/g\.alicdn\.com\/aliyun-drive-fe\/aliyun-drive-desktop-version\/(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://cdn.aliyundrive.net/downloads/apps/desktop/update/{version}/win32/x64/aDrive-{version}.exe',
	],
});
