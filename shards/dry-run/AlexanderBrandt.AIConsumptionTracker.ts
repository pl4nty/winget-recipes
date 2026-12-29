export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rygel',
		repo: 'AIUsageTracker',
	},
	urls: [
		'https://github.com/rygel/AIUsageTracker/releases/download/v{version}/AIUsageTracker_v{version}_win-x86.zip',
		'https://github.com/rygel/AIUsageTracker/releases/download/v{version}/AIUsageTracker_v{version}_win-x64.zip',
		'https://github.com/rygel/AIUsageTracker/releases/download/v{version}/AIUsageTracker_v{version}_win-arm64.zip',
		'https://github.com/rygel/AIUsageTracker/releases/download/v{version}/AIUsageTracker_Setup_v{version}_win-x86.exe',
		'https://github.com/rygel/AIUsageTracker/releases/download/v{version}/AIUsageTracker_Setup_v{version}_win-x64.exe',
		'https://github.com/rygel/AIUsageTracker/releases/download/v{version}/AIUsageTracker_Setup_v{version}_win-arm64.exe',
	],
});
