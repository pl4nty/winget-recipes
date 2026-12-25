export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sipeed',
		repo: 'picoclaw',
	},
	urls: [
		'https://github.com/sipeed/picoclaw/releases/download/v{version}/picoclaw_Windows_x86_64.zip',
		'https://github.com/sipeed/picoclaw/releases/download/v{version}/picoclaw_Windows_arm64.zip',
	],
});
