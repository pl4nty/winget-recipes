export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.anygen.io/service/settings/v3/?aid=835156&device_id=0&device_platform=pc&version_code=1.0.0',
		regex: /"(?<url>https:\/\/[^"]+\/(?<version>\d+\.\d+\.\d+))"/i,
	},
	urls: ['{captures.url}/win32-x64/anygen-{version}-x64-setup.exe'],
});
