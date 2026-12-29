export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'glyphr-studio',
		repo: 'Glyphr-Studio-Desktop',
	},
	urls: [
		'https://github.com/glyphr-studio/Glyphr-Studio-Desktop/releases/download/{github.rawTag}/Glyphr.Studio.Setup.{version}-x64.exe',
	],
});
