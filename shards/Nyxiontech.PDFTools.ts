export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jurecki007',
		repo: 'nyxiontech-tools',
	},
	urls: [
		'https://github.com/jurecki007/nyxiontech-tools/releases/download/v{version}/Nyxiontech.PDF.Tools_{version}_x64_en-US.msi',
		'https://github.com/jurecki007/nyxiontech-tools/releases/download/v{version}/Nyxiontech.PDF.Tools_{version}_x64-setup.exe',
	],
});
