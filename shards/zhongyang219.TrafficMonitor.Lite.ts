export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhongyang219',
		repo: 'TrafficMonitor',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/zhongyang219/TrafficMonitor/releases/download/V{version}/TrafficMonitor_V{version}_x86_Lite.zip',
		'https://github.com/zhongyang219/TrafficMonitor/releases/download/V{version}/TrafficMonitor_V{version}_x64_Lite.zip',
		{
			url: 'https://github.com/zhongyang219/TrafficMonitor/releases/download/V{version}/TrafficMonitor_V{version}_arm64ec_Lite.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
