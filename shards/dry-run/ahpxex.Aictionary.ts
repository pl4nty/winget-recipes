export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahpxex',
		repo: 'Aictionary',
	},
	urls: [
		'https://github.com/ahpxex/Aictionary/releases/download/v{version}/Aictionary-v{version}_windows_x86_64.msi',
	],
});
