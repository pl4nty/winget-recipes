export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zenineasa',
		repo: 'Konjugate',
	},
	urls: [
		'https://github.com/zenineasa/Konjugate/releases/download/v{version}/Konjugate-{version}-x64-setup.exe',
	],
});
