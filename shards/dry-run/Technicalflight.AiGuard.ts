export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Technicalflight',
		repo: 'AiGuard',
	},
	urls: [
		'https://github.com/Technicalflight/AiGuard/releases/download/v{version}/AI._{version}_x64-setup.exe',
		'https://github.com/Technicalflight/AiGuard/releases/download/v{version}/AI._{version}_x64_zh-CN.msi',
	],
});
