export default {
	'zhongyang219.TrafficMonitor.Full': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'zhongyang219',
			repo: 'TrafficMonitor',
			tagRegex: /^V/,
		},
		urls: [
			'https://github.com/zhongyang219/TrafficMonitor/releases/download/{github.rawTag}/TrafficMonitor_{github.rawTag}_arm64ec.zip',
			'https://github.com/zhongyang219/TrafficMonitor/releases/download/{github.rawTag}/TrafficMonitor_{github.rawTag}_x86.zip',
			'https://github.com/zhongyang219/TrafficMonitor/releases/download/{github.rawTag}/TrafficMonitor_{github.rawTag}_x64.zip',
		],
	}),
	'zhongyang219.TrafficMonitor.Lite': defineShard({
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
	}),
};
