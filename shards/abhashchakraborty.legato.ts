export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Abhash-Chakraborty',
		repo: 'legato',
	},
	urls: [
		'https://github.com/Abhash-Chakraborty/legato/releases/download/v{version}/Legato_{version}_x64-setup.exe',
		'https://github.com/Abhash-Chakraborty/legato/releases/download/v{version}/Legato_{version}_arm64-setup.exe',
		'https://github.com/Abhash-Chakraborty/legato/releases/download/v{version}/Legato_{version}_x64_en-US.msi',
		'https://github.com/Abhash-Chakraborty/legato/releases/download/v{version}/Legato_{version}_arm64_en-US.msi',
	],
});
