export default {
	'EpicGames.Lore': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'EpicGames',
			repo: 'lore',
		},
		urls: [
			'https://github.com/EpicGames/lore/releases/download/v{version}/lore-v{version}-x86_64-pc-windows-msvc.zip',
			'https://github.com/EpicGames/lore/releases/download/v{version}/lore-v{version}-x86_64-pc-windows-msvc.msi',
		],
	}),
	'EpicGames.LoreServer': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'EpicGames',
			repo: 'lore',
		},
		urls: [
			'https://github.com/EpicGames/lore/releases/download/v{version}/loreserver-v{version}-x86_64-pc-windows-msvc.zip',
		],
	}),
};
