export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pseymour',
		repo: 'MakeMeAdmin',
	},
	urls: [
		'https://github.com/pseymour/MakeMeAdmin/releases/download/v{version}/MakeMeAdmin-{version}-x64-en-us.msi',
		'https://github.com/pseymour/MakeMeAdmin/releases/download/v{version}/MakeMeAdmin-{version}-x64-da.msi',
		'https://github.com/pseymour/MakeMeAdmin/releases/download/v{version}/MakeMeAdmin-{version}-x64-de.msi',
		'https://github.com/pseymour/MakeMeAdmin/releases/download/v{version}/MakeMeAdmin-{version}-x64-fr.msi',
	],
});
