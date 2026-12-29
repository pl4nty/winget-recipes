export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mahadyusufitfort-hue',
		repo: 'madpdf-releases',
	},
	urls: [
		'https://github.com/mahadyusufitfort-hue/madpdf-releases/releases/download/v{version}/MadPDF-{version}-x64.msi',
	],
});
