export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pawelsalawa',
		repo: 'letos',
	},
	urls: [
		'https://github.com/pawelsalawa/letos/releases/download/{version}/Letos-{version}-windows-x64-setup.exe',
		'https://github.com/pawelsalawa/letos/releases/download/{version}/Letos-{version}-windows-arm64-setup.exe',
	],
});
