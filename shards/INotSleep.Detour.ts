export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'INotSleep',
		repo: 'Detour',
	},
	urls: [
		'https://github.com/INotSleep/Detour/releases/download/v{version}/Detour_{version}_x64-setup.exe',
		'https://github.com/INotSleep/Detour/releases/download/v{version}/Detour_{version}_x64_en-US.msi',
	],
});
