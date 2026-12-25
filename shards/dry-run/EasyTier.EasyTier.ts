export default defineShard({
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
});
