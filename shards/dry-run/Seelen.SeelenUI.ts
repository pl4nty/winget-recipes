export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eythaann',
		repo: 'Seelen-UI',
	},
	urls: [
		'https://github.com/eythaann/Seelen-UI/releases/download/v{version}/Seelen.UI_{version}.0_x64.Msix',
		'https://github.com/eythaann/Seelen-UI/releases/download/v{version}/Seelen.UI_{version}_x64-setup.exe',
		'https://github.com/eythaann/Seelen-UI/releases/download/v{version}/Seelen.UI_{version}.0_arm64.Msix',
		'https://github.com/eythaann/Seelen-UI/releases/download/v{version}/Seelen.UI_{version}_arm64-setup.exe',
	],
});
