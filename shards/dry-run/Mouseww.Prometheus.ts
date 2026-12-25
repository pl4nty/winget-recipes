export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mouseww',
		repo: 'Bambao',
	},
	urls: [
		'https://github.com/Mouseww/Bambao/releases/download/v{version}/Bambao_{version}_x64-setup.exe',
		'https://github.com/Mouseww/Bambao/releases/download/v{version}/Bambao_{version}_x64_en-US.msi',
	],
});
