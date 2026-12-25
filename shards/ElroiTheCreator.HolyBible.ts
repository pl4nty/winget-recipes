export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Elroi-thecreator',
		repo: 'bibleweb',
	},
	urls: [
		'https://github.com/Elroi-thecreator/bibleweb/releases/download/v{version}/HolyBible-Portable.exe',
	],
});
