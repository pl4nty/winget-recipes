export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'betterleaks',
		repo: 'betterleaks',
	},
	urls: [
		'https://github.com/betterleaks/betterleaks/releases/download/v{version}/betterleaks_{version}_windows_x64.zip',
		'https://github.com/betterleaks/betterleaks/releases/download/v{version}/betterleaks_{version}_windows_arm64.zip',
	],
});
