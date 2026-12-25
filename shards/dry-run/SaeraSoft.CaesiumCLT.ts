export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lymphatus',
		repo: 'caesium-clt',
	},
	urls: [
		'https://github.com/Lymphatus/caesium-clt/releases/download/v{version}/caesiumclt-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
