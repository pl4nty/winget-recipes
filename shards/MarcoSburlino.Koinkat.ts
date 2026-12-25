export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MarcoSburlino',
		repo: 'Koinkat',
	},
	urls: [
		'https://github.com/MarcoSburlino/Koinkat/releases/download/v{version}/Koinkat_{version}_x64-setup.exe',
		'https://github.com/MarcoSburlino/Koinkat/releases/download/v{version}/Koinkat_{version}_x64_en-US.msi',
	],
});
