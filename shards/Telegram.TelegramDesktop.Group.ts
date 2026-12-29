export default {
	'Telegram.TelegramDesktop': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'telegramdesktop',
			repo: 'tdesktop',
		},
		urls: [
			'https://github.com/telegramdesktop/tdesktop/releases/download/v{version}/td-setup-win-x64-{version}.exe',
			'https://github.com/telegramdesktop/tdesktop/releases/download/v{version}/td-setup-win-x86-{version}.exe',
			{
				url: 'https://github.com/telegramdesktop/tdesktop/releases/download/v{version}/td-setup-win-arm-{version}.exe',
				overrides: {
					Architecture: 'arm64',
				},
			},
			'https://github.com/telegramdesktop/tdesktop/releases/download/v{version}/td-portable-win-x64-{version}.zip',
			'https://github.com/telegramdesktop/tdesktop/releases/download/v{version}/td-portable-win-x86-{version}.zip',
			{
				url: 'https://github.com/telegramdesktop/tdesktop/releases/download/v{version}/td-portable-win-arm-{version}.zip',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
	}),
	'Telegram.TelegramDesktop.Beta': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'telegramdesktop',
			repo: 'tdesktop',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			{
				url: 'https://github.com/telegramdesktop/tdesktop/releases/download/{github.rawTag}/td-setup-win-x64-{version}-beta.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	}),
};
