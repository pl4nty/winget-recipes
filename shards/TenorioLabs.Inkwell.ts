export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tenorio-labs',
		repo: 'inkwell-releases',
	},
	urls: [
		'https://github.com/tenorio-labs/inkwell-releases/releases/download/v{version}/Inkwell_{version}_x64_en-US.msi',
		'https://github.com/tenorio-labs/inkwell-releases/releases/download/v{version}/Inkwell_{version}_x64-setup.exe',
	],
});
