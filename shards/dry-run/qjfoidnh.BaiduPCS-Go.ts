export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qjfoidnh',
		repo: 'BaiduPCS-Go',
	},
	urls: [
		'https://github.com/qjfoidnh/BaiduPCS-Go/releases/download/v{version}/BaiduPCS-Go-v{version}-windows-x86.zip',
		'https://github.com/qjfoidnh/BaiduPCS-Go/releases/download/v{version}/BaiduPCS-Go-v{version}-windows-x64.zip',
	],
});
