export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Embarcadero',
		repo: 'Dev-Cpp',
		method: 'api-latest',
		assetRegex: /^Embarcadero_Dev-Cpp_\d+(?:[._]\d+)*_TDM-GCC_\d+(?:[._]\d+)*_Setup\.exe$/i,
	},
});
