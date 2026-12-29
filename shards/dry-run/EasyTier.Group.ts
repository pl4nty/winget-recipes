export default {
	'EasyTier.EasyTier': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'EasyTier',
			repo: 'EasyTier',
		},
		urls: [
			'https://github.com/EasyTier/EasyTier/releases/download/v{version}/easytier-windows-i686-v{version}.zip',
			'https://github.com/EasyTier/EasyTier/releases/download/v{version}/easytier-windows-x86_64-v{version}.zip',
			'https://github.com/EasyTier/EasyTier/releases/download/v{version}/easytier-windows-arm64-v{version}.zip',
		],
	}),
	'EasyTier.EasyTierGUI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'EasyTier',
			repo: 'EasyTier',
		},
		urls: [
			'https://github.com/EasyTier/EasyTier/releases/download/v{version}/easytier-gui_{version}_x64-setup.exe',
			'https://github.com/EasyTier/EasyTier/releases/download/v{version}/easytier-gui_{version}_arm64-setup.exe',
			'https://github.com/EasyTier/EasyTier/releases/download/v{version}/easytier-gui_{version}_x86-setup.exe',
		],
	}),
};
