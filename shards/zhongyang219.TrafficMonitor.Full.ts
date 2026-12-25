export default defineShard({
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
});
