export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tonyantony300',
		repo: 'dashbeam',
	},
	urls: [
		'https://github.com/tonyantony300/dashbeam/releases/download/v{version}/DashBeam_{version}_x64-setup.exe',
		'https://github.com/tonyantony300/dashbeam/releases/download/v{version}/DashBeam_{version}_x64_en-US.msi',
	],
});
