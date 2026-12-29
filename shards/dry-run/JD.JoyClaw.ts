export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://joyedit.jd.com/api/v1/saas/desktop/update/v1/policy?channel=stable&platform=win32&arch=x64',
		path: 'data.latestVersion',
	},
	urls: [
		'https://aichat.s3-ipv6.cn-north-1.jdcloud-oss.com/desktop-release-assets/stable/{version}/win32/x64/JoyClaw-{version}-x64.exe',
	],
});
