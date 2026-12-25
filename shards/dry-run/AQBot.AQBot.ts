export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AQBot-Desktop',
		repo: 'AQBot',
	},
	urls: [
		'https://github.com/AQBot-Desktop/AQBot/releases/download/v{version}/AQBot_{version}_x64-setup.exe',
		'https://github.com/AQBot-Desktop/AQBot/releases/download/v{version}/AQBot_{version}_arm64-setup.exe',
		'https://github.com/AQBot-Desktop/AQBot/releases/download/v{version}/AQBot_{version}_x64_en-US.msi',
		'https://github.com/AQBot-Desktop/AQBot/releases/download/v{version}/AQBot_{version}_arm64_en-US.msi',
	],
});
