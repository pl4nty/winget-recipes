export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PasteBar',
		repo: 'PasteBarApp',
	},
	urls: [
		'https://github.com/PasteBar/PasteBarApp/releases/download/v{version}/PasteBar_{version}_x64-setup.exe',
		'https://github.com/PasteBar/PasteBarApp/releases/download/v{version}/PasteBar_{version}_x64_en-US.msi',
		'https://github.com/PasteBar/PasteBarApp/releases/download/v{version}/PasteBar_{version}_arm64-setup.exe',
	],
});
