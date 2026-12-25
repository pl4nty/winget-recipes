export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sum1re',
		repo: 'caption_ocr_tool',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/sum1re/caption_ocr_tool/releases/download/{version}/cocr_{version}_windows_installer_x86_64.exe',
	],
});
